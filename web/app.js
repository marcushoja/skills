import { marked } from './vendor/marked.js';
import DOMPurify from './vendor/purify.mjs';
import { fileUrl, firstDescriptionSentence, generateInstallCommand, getAgentPackage, getSelection, getSkillInvocation, getSkillInvocations, splitFrontmatter, targets, terminals, toolNames } from './hub-core.js';

const $ = (id) => document.getElementById(id);
const element = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};
const button = (text, className) => {
  const node = element('button', text, className);
  node.type = 'button';
  return node;
};
const sourceBase = window.location.origin;
const preferences = [
  ['tool', 'skills-hub.target-tool', targets],
  ['terminal', 'skills-hub.terminal', terminals],
];
const manual = new Set();
const projectTemplates = new Map();
const skillRows = new Map();
const fileButtons = new Map();
const toolHelp = document.querySelectorAll('[data-tool-help]');
const templateChoices = $('template-choices');
let manifest;
let activePreview;
let previewSkill;
let previewRequest;
let previewFileSelect;

function renderTree(nodes, parent) {
  const list = element('ul', undefined, 'tree-list');
  for (const node of nodes) {
    const item = element('li');
    if (node.kind === 'category') {
      const section = element('details');
      section.open = true;
      section.append(element('summary', node.name));
      renderTree(node.children, section);
      item.append(section);
    } else if (node.kind === 'template') {
      const template = projectTemplates.get(node.id);
      const row = element('div', undefined, 'skill-row');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'project-template';
      radio.value = node.id;
      radio.setAttribute('aria-label', `Vorlage ${template.title} installieren`);
      const name = button(template.title, 'skill-name');
      name.addEventListener('click', () => showProjectTemplate(template, name));
      row.append(radio, name);
      item.append(row);
    } else {
      const row = element('div', undefined, 'skill-row');
      const checkbox = element('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('aria-label', `${node.id} installieren`);
      const name = button(node.id, 'skill-name');
      const label = element('div', undefined, 'skill-label');
      const tooltip = element('span', firstDescriptionSentence(manifest.skills[node.id].description), 'skill-tooltip');
      tooltip.id = `about-${node.id}`;
      tooltip.setAttribute('role', 'tooltip');
      name.setAttribute('aria-describedby', tooltip.id);
      label.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return;
        label.dataset.mouseOver = 'true';
        delete label.dataset.dismissed;
      });
      label.addEventListener('pointerleave', (event) => {
        if (event.pointerType === 'mouse') delete label.dataset.mouseOver;
      });
      name.addEventListener('focus', () => { delete label.dataset.dismissed; });
      label.append(name, tooltip);
      const reason = element('small', undefined, 'required');
      reason.id = `required-${node.id}`;
      reason.hidden = true;
      checkbox.setAttribute('aria-describedby', reason.id);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) manual.add(node.id);
        else manual.delete(node.id);
        updateSelection();
      });
      name.addEventListener('click', () => showSkill(node.id));
      row.append(checkbox, label, reason);
      item.append(row);
      skillRows.set(node.id, { checkbox, name, reason });
    }
    list.append(item);
  }
  parent.append(list);
}

async function copyField(field, status, success = 'Kopiert.') {
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = success;
  } catch {
    const wasHidden = field.hidden;
    const control = document.activeElement;
    field.hidden = false;
    field.focus();
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Keep the text selected for manual copying. */ }
    if (copied && wasHidden) {
      field.hidden = true;
      control?.focus();
    }
    status.textContent = copied ? success : 'Text markiert. Bitte manuell kopieren.';
  }
}

function actionIcon(id) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'action-icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', `#icon-${id}`);
  svg.append(use);
  return svg;
}

function updateInvocations(tool) {
  for (const help of toolHelp) help.hidden = help.dataset.toolHelp !== tool;
  const list = $('skill-invocations');
  const status = $('invocation-status');
  const invocations = getSkillInvocations(tool, manual, manifest?.skills);
  status.textContent = '';
  list.hidden = !invocations.length;
  list.replaceChildren(...invocations.map((invocation) => {
    const item = element('li', undefined, 'controls');
    const field = element('input', undefined, 'invocation');
    field.value = invocation;
    field.readOnly = true;
    field.setAttribute('aria-label', `Skill-Aufruf ${invocation}`);
    const copy = button(undefined, 'quiet icon-action');
    copy.title = `Aufruf ${invocation} kopieren`;
    copy.setAttribute('aria-label', copy.title);
    copy.append(actionIcon('copy'));
    copy.addEventListener('click', () => copyField(field, status));
    item.append(field, copy);
    return item;
  }));
}

function updateSelection() {
  const tool = $('tool').value;
  const terminal = $('terminal').value;
  $('target').textContent = targets[tool];
  $('command-help').textContent = `Kopiere den gesamten Block und füge ihn im Projektstamm in ${terminals[terminal]} ein.`;
  $('copy-status').textContent = '';
  updateInvocations(tool);
  if (!manifest) return;
  const template = projectTemplates.get(templateChoices.querySelector('input:checked')?.value);
  const { ids, requiredBy } = getSelection(manifest.skills, manual);
  for (const [id, { checkbox, reason }] of skillRows) {
    const required = requiredBy.get(id);
    checkbox.checked = manual.has(id) || Boolean(required);
    checkbox.disabled = Boolean(required);
    reason.hidden = !required;
    reason.textContent = required ? `Benötigt von: ${required.join(', ')}` : '';
  }
  const selected = [];
  if (ids.length) selected.push(`${ids.length} Skills insgesamt · ${manual.size} direkt ausgewählt`);
  if (template) selected.push(`AGENTS.md: ${template.title} (falls nicht vorhanden)`);
  $('selection').textContent = selected.join(' · ') || 'Keine Auswahl';
  $('clear').disabled = !manual.size && !template;
  document.querySelector('.after-install').hidden = Boolean(template && !ids.length);
  try {
    $('command').value = generateInstallCommand(manifest.skills, manual, tool, manifest.downloadBaseUrl || sourceBase, terminal, template);
  } catch (error) {
    $('command').value = '';
    $('copy-status').textContent = error.message;
  }
  $('copy').disabled = !$('command').value;
}

function setActivePreview(name) {
  activePreview?.removeAttribute('aria-current');
  activePreview = name;
  activePreview.setAttribute('aria-current', 'true');
  $('link-status').textContent = '';
  $('share-status').textContent = '';
  $('share-link').hidden = true;
}

function updatePreviewForTool() {
  const tool = $('tool').value;
  const artifact = getAgentPackage(previewSkill, tool, document.baseURI);
  const prompt = $('agent-prompt');
  $('prompt-status').textContent = '';
  prompt.hidden = true;
  prompt.value = artifact?.prompt ?? '';
  const download = $('skill-download');
  const copyPrompt = $('copy-prompt');
  $('skill-actions').hidden = !previewSkill;
  download.hidden = copyPrompt.hidden = !artifact;
  if (artifact) {
    download.href = artifact.url;
    download.download = `${previewSkill.id}.zip`;
    download.title = `ZIP für ${toolNames[tool]} herunterladen`;
    download.setAttribute('aria-label', download.title);
    copyPrompt.title = `Agenten-Prompt kopieren (${toolNames[tool]})`;
  }
  $('preview-invocation').hidden = !previewSkill;
  if (!previewSkill) return;
  const { automatic, manual } = previewSkill.invocation[tool];
  $('preview-invocation-label').textContent = `Aufruf in ${toolNames[tool]}`;
  $('preview-invocation-mode').textContent = automatic
    ? 'Bei passender Aufgabe automatisch möglich'
    : manual ? 'Nur manuell' : 'Nicht aufrufbar';
  $('preview-manual-invocation').hidden = !manual;
  if (manual) $('preview-invocation-command').textContent = getSkillInvocation(tool, previewSkill.id);
}

function showProjectTemplate(template, name) {
  setActivePreview(name);
  previewSkill = undefined;
  updatePreviewForTool();
  $('preview-title').textContent = template.title;
  $('skill-type').textContent = 'Projektvorlage';
  $('skill-type').hidden = false;
  $('description').textContent = 'Wird als AGENTS.md im Projektstamm angelegt, wenn die Datei noch fehlt.';
  $('dependencies').hidden = true;
  $('files').hidden = true;
  previewFileSelect = undefined;
  fileButtons.clear();
  void showFile(template, template.files[0]);
}

function showSkill(id) {
  const skill = manifest.skills[id];
  setActivePreview(skillRows.get(id).name);
  previewSkill = skill;
  updatePreviewForTool();
  $('preview-title').textContent = id;
  $('skill-type').textContent = skill.type === 'workflow' ? 'Workflow' : 'Skill';
  $('skill-type').hidden = false;
  $('description').textContent = skill.description;

  const deps = $('dependencies');
  deps.replaceChildren();
  deps.hidden = !skill.directDeps.length;
  if (skill.directDeps.length) {
    deps.append(element('strong', 'Direkte Abhängigkeiten'));
    const chips = element('div', undefined, 'chips');
    for (const dependency of skill.directDeps) {
      const chip = button(dependency, 'chip');
      chip.addEventListener('click', () => showSkill(dependency));
      chips.append(chip);
    }
    deps.append(chips);
    deps.append(element('p', 'Das ZIP enthält alle direkten und indirekten Abhängigkeiten.', 'muted'));
  }

  const files = $('files');
  files.hidden = false;
  files.replaceChildren();
  fileButtons.clear();
  const previewFiles = skill.files.filter((file) => file !== 'LICENSE');
  previewFileSelect = undefined;
  if (previewFiles.length > 20) {
    const select = element('select');
    select.id = 'preview-file-select';
    const label = element('label', 'Datei anzeigen', 'muted');
    label.htmlFor = select.id;
    select.append(...previewFiles.map((file) => element('option', file)));
    select.addEventListener('change', () => showFile(skill, select.value));
    previewFileSelect = select;
    files.append(label, select);
  } else {
    for (const file of previewFiles) {
      const tab = button(file, 'file');
      tab.addEventListener('click', () => showFile(skill, file));
      fileButtons.set(file, tab);
      files.append(tab);
    }
  }
  void showFile(skill, 'SKILL.md');
}

function openSharedSkill() {
  const id = new URL(window.location.href).searchParams.get('skill');
  if (id === null) return;
  if (!skillRows.has(id)) {
    $('link-status').textContent = 'Der verlinkte Skill ist nicht im Katalog.';
    return;
  }
  showSkill(id);
  if (window.matchMedia('(max-width: 48rem)').matches) $('preview').scrollIntoView();
}

function renderMarkdown(skill, file, text, url) {
  const fragment = DOMPurify.sanitize(marked.parse(text), {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['img', 'video', 'audio', 'picture', 'source', 'track', 'form', 'input', 'style'],
    FORBID_ATTR: ['style'],
    RETURN_DOM_FRAGMENT: true,
  });
  const paths = new Map(skill.files.map((name) => [fileUrl(sourceBase, skill.repoPath, name), name]));
  for (const link of fragment.querySelectorAll('a[href]')) {
    let dest;
    try { dest = new URL(link.getAttribute('href'), url); } catch { /* Invalid URL. */ }
    if (dest && paths.has(dest.origin + dest.pathname) && !dest.search) {
      const filename = paths.get(dest.origin + dest.pathname);
      link.href = dest.href;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        if (filename !== file) void showFile(skill, filename);
      });
    } else if (dest && ['http:', 'https:'].includes(dest.protocol) && dest.origin !== sourceBase) {
      link.href = dest.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.removeAttribute('href');
    }
  }
  const markdown = element('div', undefined, 'markdown');
  markdown.append(fragment);
  return markdown;
}

async function showFile(skill, file) {
  previewRequest?.abort();
  const request = new AbortController();
  previewRequest = request;
  for (const [name, tab] of fileButtons) tab.setAttribute('aria-pressed', String(name === file));
  if (previewFileSelect) previewFileSelect.value = file;
  const content = $('content');
  content.scrollTop = 0;
  content.scrollLeft = 0;
  const size = skill.fileInfo[file].size;
  if (size > 512 * 1024) {
    content.replaceChildren(element('p', 'Datei zu groß für die Vorschau (max. 512 KiB). Sie wird trotzdem mit installiert.', 'muted'));
    return;
  }
  content.replaceChildren(element('p', 'Datei wird geladen …', 'muted'));
  try {
    const url = fileUrl(sourceBase, skill.repoPath, file);
    const response = await fetch(url, { signal: request.signal, cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = await response.arrayBuffer();
    if (request.signal.aborted) return;
    let text;
    try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { /* Binary data. */ }
    if (text === undefined || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(text)) {
      content.replaceChildren(element('p', 'Keine Textvorschau verfügbar. Die Datei wird trotzdem mit installiert.', 'muted'));
    } else if (/\.md$/i.test(file)) {
      const { body, frontmatter } = splitFrontmatter(text);
      const markdown = renderMarkdown(skill, file, body, url);
      content.replaceChildren(markdown);
      if (frontmatter !== null) {
        const meta = element('details', undefined, 'metadata');
        meta.append(element('summary', 'YAML-Frontmatter'), element('pre', frontmatter.trimEnd()));
        content.prepend(meta);
      }
    } else {
      const pre = element('pre');
      pre.append(element('code', text));
      content.replaceChildren(pre);
    }
  } catch (error) {
    if (!request.signal.aborted) content.replaceChildren(element('p', `Datei konnte nicht geladen werden: ${error.message}`));
  }
}

for (const [id, key] of preferences) {
  $(id).addEventListener('change', () => {
    try { window.localStorage.setItem(key, $(id).value); } catch { /* Storage is optional. */ }
    updateSelection();
    if (id === 'tool') updatePreviewForTool();
  });
}
templateChoices.addEventListener('change', updateSelection);
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const label of $('tree').querySelectorAll('.skill-label[data-mouse-over], .skill-label:focus-within')) {
    label.dataset.dismissed = 'true';
  }
});
$('clear').addEventListener('click', () => {
  manual.clear();
  $('no-project-template').checked = true;
  updateSelection();
});
$('copy').addEventListener('click', () => copyField($('command'), $('copy-status')));
$('share-skill').addEventListener('click', () => {
  if (!previewSkill) return;
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('skill', previewSkill.id);
  const field = $('share-link');
  field.value = url.href;
  void copyField(field, $('share-status'), 'Link kopiert.');
});
$('copy-prompt').addEventListener('click', () => copyField($('agent-prompt'), $('prompt-status'),
  'Agenten-Prompt kopiert. Füge ihn im Agenten des Zielprojekts ein.'));

async function init() {
  for (const [id, key, options] of preferences) {
    $(id).selectedIndex = 0;
    try {
      const saved = window.localStorage.getItem(key);
      if (Object.hasOwn(options, saved)) $(id).value = saved;
    } catch { /* Fall back to the default if storage is unavailable. */ }
  }
  updateSelection();
  try {
    const response = await fetch('./manifest.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    manifest = await response.json();
    for (const [key, title, description] of [
      ['workflows', 'Workflows', 'Verbinden mehrere Skills zu einem Ablauf.'],
      ['skills', 'Skills', 'Wiederverwendbare Arbeitsanweisungen für einzelne Aufgaben.'],
    ]) {
      const group = element('details', undefined, 'group');
      group.open = true;
      group.append(element('summary', title), element('p', description, 'group-description'));
      const nodes = manifest.tree[key];
      if (nodes.length) renderTree(nodes, group);
      else group.append(element('p', 'Noch keine Einträge.', 'muted'));
      $('tree').append(group);
    }
    if (manifest.tree.projectTemplates?.length) {
      for (const template of manifest.projectTemplates) projectTemplates.set(template.id, template);
      renderTree(manifest.tree.projectTemplates, templateChoices);
      $('project-templates').hidden = false;
    }
    const count = Object.keys(manifest.skills).length;
    const templateCount = projectTemplates.size;
    $('catalog-status').textContent = `${count} ${count === 1 ? 'Skill' : 'Skills'} inkl. Workflows`
      + (templateCount ? ` · ${templateCount} ${templateCount === 1 ? 'Projektvorlage' : 'Projektvorlagen'}` : '');
    updateSelection();
    openSharedSkill();
  } catch (error) {
    $('catalog-status').textContent = `Katalog konnte nicht geladen werden: ${error.message}`;
  }
}

void init();
