const invalidWindowsPart = /[<>:"|?*]|[ .]$|^(?:con|conin\$|conout\$|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³]) *(?:\.|$)/iu;

export function renderPowerShellInstaller(target, entries, httpsOnly, template) {
  const skills = entries.map(({ id, files, bundle }) => {
    const downloads = files.map(({ file, parts, url, sha256 }) => {
      if (parts.some((part) => invalidWindowsPart.test(part))) {
        throw new Error(`Unter Windows ist dieser Dateipfad nicht möglich: ${file}`);
      }
      return { file, url, sha256 };
    });
    return bundle ? { id, bundle } : { id, files: downloads };
  });
  return `& {
  # Im Projektstamm ausführen. Eigene und nicht ausgewählte Skill-Ordner bleiben unverändert.
  # Alle Dateien werden heruntergeladen und geprüft, bevor ein Hub-Skill ersetzt wird.
  $ErrorActionPreference = 'Stop'
  $target = '${target}'
  $httpsOnly = ${httpsOnly ? '$true' : '$false'}
  $planJson = @'
${JSON.stringify({ skills, template }, null, 2).replace(/[\u0085\u2028\u2029]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`)}
'@
${installer}
}
`;
}

const installer = String.raw`  $installPlan = ConvertFrom-Json -InputObject $planJson
  $plan = $installPlan.skills
  $template = $installPlan.template
  $marker = '.skills-hub-managed'

  function Get-HubAttributes($path) {
    try { [IO.File]::GetAttributes($path) }
    catch [IO.FileNotFoundException], [IO.DirectoryNotFoundException] { }
  }

  function Test-HubLink($attributes) {
    return (($attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0)
  }

  function Test-HubDirectory($attributes) {
    return (($attributes -band [IO.FileAttributes]::Directory) -ne 0)
  }

  function New-HubDirectory($path) {
    if (Test-HubLink (Get-HubAttributes $path)) { throw "Kein Einbau über einen Symlink oder eine Junction: $path" }
    [void][IO.Directory]::CreateDirectory($path)
  }

  function Remove-HubStage($path) {
    $attributes = Get-HubAttributes $path
    if ($null -eq $attributes) { return }
    if (Test-HubDirectory $attributes) {
      # Junctions nur als Eintrag entfernen, nicht in ihr Ziel wechseln.
      if (-not (Test-HubLink $attributes)) {
        foreach ($entry in [IO.Directory]::EnumerateFileSystemEntries($path)) { Remove-HubStage $entry }
      }
      [IO.Directory]::Delete($path)
    } else {
      [IO.File]::Delete($path)
    }
  }

  function Get-HubDestination($id) {
    $path = [IO.Path]::Combine($target, $id)
    $attributes = Get-HubAttributes $path
    if ($null -ne $attributes) {
      if ((Test-HubLink $attributes) -or -not (Test-HubDirectory $attributes)) {
        throw "Nicht vom Skills Hub verwalteter Eintrag bleibt erhalten: $path"
      }
      $markerPath = [IO.Path]::Combine($path, $marker)
      $tag = Get-HubAttributes $markerPath
      if ($null -eq $tag -or (Test-HubLink $tag) -or (Test-HubDirectory $tag) -or
          [IO.File]::ReadAllText($markerPath).TrimEnd([char[]]@(13, 10)) -cne "skills-hub:$id") {
        throw "Nicht vom Skills Hub verwalteter Eintrag bleibt erhalten: $path"
      }
    }
    return $attributes
  }

  function Get-HubSha256($path) {
    $sha = [Security.Cryptography.SHA256]::Create()
    try {
      $stream = [IO.File]::OpenRead($path)
      try { return [BitConverter]::ToString($sha.ComputeHash($stream)).Replace('-', '') }
      finally { $stream.Dispose() }
    } finally { $sha.Dispose() }
  }

  function Save-HubFile($url, $path) {
    $uri = [Uri]$url
    for ($hop = 0; $hop -le 10; $hop++) {
      if (($uri.Scheme -notin @('http', 'https')) -or ($httpsOnly -and $uri.Scheme -ne 'https')) {
        throw "Nicht erlaubtes Download-Protokoll: $uri"
      }
      $response = $client.GetAsync($uri, [Net.Http.HttpCompletionOption]::ResponseHeadersRead).GetAwaiter().GetResult()
      try {
        if ([int]$response.StatusCode -in @(301, 302, 303, 307, 308) -and $response.Headers.Location) {
          $uri = [Uri]::new($uri, $response.Headers.Location)
          continue
        }
        if (-not $response.IsSuccessStatusCode) { throw "HTTP $([int]$response.StatusCode): $uri" }
        $output = [IO.File]::Open($path, [IO.FileMode]::CreateNew, [IO.FileAccess]::Write, [IO.FileShare]::None)
        try { [void]$response.Content.CopyToAsync($output).GetAwaiter().GetResult() }
        finally { $output.Dispose() }
        return
      } finally { $response.Dispose() }
    }
    throw "Zu viele Download-Weiterleitungen: $url"
  }

  $location = Get-Location
  if ($location.Provider.Name -ne 'FileSystem') { throw 'Bitte im Zielprojekt im Dateisystem ausführen.' }
  $project = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath('.')
  if ([IO.Path]::GetPathRoot($project) -eq $project) { throw 'Bitte im Zielprojekt ausführen, nicht im Wurzelverzeichnis.' }
  $target = [IO.Path]::GetFullPath([IO.Path]::Combine($project, $target))
  $lockStream = $null
  if ($plan.Count -gt 0) {
    New-HubDirectory ([IO.Path]::GetDirectoryName($target))
    New-HubDirectory $target
    $lock = [IO.Path]::Combine($target, '.skills-hub.lock')
    try { $lockStream = [IO.File]::Open($lock, [IO.FileMode]::CreateNew, [IO.FileAccess]::Write, [IO.FileShare]::None) }
    catch { throw "Installationssperre vorhanden oder nicht anlegbar: $lock ($($_.Exception.Message))" }
  }

  $stage = $null
  $templateStage = $null
  $client = $null
  $preserve = $false
  try {
    foreach ($skill in $plan) { [void](Get-HubDestination $skill.id) }
    $agents = [IO.Path]::Combine($project, 'AGENTS.md')
    $needsTemplate = $template -and $null -eq (Get-HubAttributes $agents)
    if ($plan.Count -gt 0 -or $needsTemplate) {
      Add-Type -AssemblyName System.Net.Http
      $handler = [Net.Http.HttpClientHandler]::new()
      $handler.AllowAutoRedirect = $false
      $client = [Net.Http.HttpClient]::new($handler)
    }
    if ($plan.Count -gt 0) {
      $stagePath = [IO.Path]::Combine($target, ('.skills-hub.' + [Guid]::NewGuid().ToString('N')))
      New-HubDirectory $stagePath
      $stage = $stagePath
      $new = [IO.Path]::Combine($stage, 'new')
      $backup = [IO.Path]::Combine($stage, 'backup')
      New-HubDirectory $backup
    }
    foreach ($skill in $plan) {
      $stagedSkill = [IO.Path]::Combine($new, $skill.id)
      if ($skill.bundle) {
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        $archive = [IO.Path]::Combine($stage, 'bundle.zip')
        $unpack = [IO.Path]::Combine($stage, 'bundle')
        Save-HubFile $skill.bundle.url $archive
        if ((Get-HubSha256 $archive) -ne $skill.bundle.sha256) {
          throw "Prüfsumme stimmt nicht: $($skill.id) (bitte Hub neu laden)"
        }
        [IO.Compression.ZipFile]::ExtractToDirectory($archive, $unpack)
        New-HubDirectory $new
        [IO.Directory]::Move([IO.Path]::Combine($unpack, $skill.id), $stagedSkill)
        [IO.Directory]::Delete($unpack)
        [IO.File]::Delete($archive)
      } else {
        New-HubDirectory $stagedSkill
        foreach ($file in $skill.files) {
          $stagedFile = [IO.Path]::GetFullPath([IO.Path]::Combine($stagedSkill, $file.file))
          [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($stagedFile))
          Save-HubFile $file.url $stagedFile
          if ((Get-HubSha256 $stagedFile) -ne $file.sha256) {
            throw "Prüfsumme stimmt nicht: $stagedFile (bitte Hub neu laden)"
          }
        }
      }
      [IO.File]::WriteAllText([IO.Path]::Combine($stagedSkill, $marker), "skills-hub:$($skill.id)" + [char]10)
    }
    if ($needsTemplate) {
      $templatePath = [IO.Path]::Combine($project, ('.skills-hub-project.' + [Guid]::NewGuid().ToString('N')))
      New-HubDirectory $templatePath
      $templateStage = $templatePath
      $stagedAgents = [IO.Path]::Combine($templateStage, 'AGENTS.md')
      Save-HubFile $template.url $stagedAgents
      if ((Get-HubSha256 $stagedAgents) -ne $template.sha256) {
        throw "Prüfsumme stimmt nicht: $stagedAgents (bitte Hub neu laden)"
      }
    }

    # Bereits verwaltete Ordner sichern und bei fehlgeschlagenem Austausch zurücklegen.
    foreach ($skill in $plan) { [void](Get-HubDestination $skill.id) }
    $preserve = $true
    foreach ($skill in $plan) {
      $dest = [IO.Path]::Combine($target, $skill.id)
      $saved = [IO.Path]::Combine($backup, $skill.id)
      if ($null -ne (Get-HubDestination $skill.id)) { [IO.Directory]::Move($dest, $saved) }
      try { [IO.Directory]::Move([IO.Path]::Combine($new, $skill.id), $dest) }
      catch {
        if ([IO.Directory]::Exists($saved) -and $null -eq (Get-HubAttributes $dest)) { [IO.Directory]::Move($saved, $dest) }
        throw
      }
    }
    $preserve = $false
    if ($plan.Count -gt 0) {
      Write-Output "Installiert unter $($target):"
      foreach ($skill in $plan) { Write-Output "  $($skill.id)" }
    }
    if ($template) {
      if ($needsTemplate -and $null -eq (Get-HubAttributes $agents)) {
        try {
          # Die Zwei-Argument-Variante von Move ersetzt keine vorhandene Datei.
          [IO.File]::Move($stagedAgents, $agents)
          Write-Output 'Angelegt: AGENTS.md'
          return
        } catch {
          if ($null -eq (Get-HubAttributes $agents)) { throw }
        }
      }
      Write-Warning ($template.existingAgentsWarning + [Environment]::NewLine + $template.existingAgentsHelp) -WarningAction Continue
    }
  } finally {
    try {
      if ($client) { $client.Dispose() }
      if ($stage) {
        if ($preserve) { Write-Warning "Einbau unterbrochen. Sicherungen können hier liegen: $backup" }
        else { Remove-HubStage $stage }
      }
    } finally {
      try {
        if ($templateStage) { Remove-HubStage $templateStage }
      } finally {
        if ($lockStream) {
          $lockStream.Dispose()
          [IO.File]::Delete($lock)
        }
      }
    }
  }`;
