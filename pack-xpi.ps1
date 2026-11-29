$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$files = @()
function Add-Tree([string]$dir, [string]$base) {
  foreach ($item in Get-ChildItem $dir) {
    $rel = if ($base) { "$base/$($item.Name)" } else { $item.Name }
    if ($item.PSIsContainer) {
      Add-Tree $item.FullName $rel
    } else {
      $script:files += [pscustomobject]@{ Full = $item.FullName; Rel = $rel.Replace("\", "/") }
    }
  }
}

foreach ($name in @("manifest.json", "content.js", "LICENSE", "README.md", "icons", "words")) {
  $full = Join-Path $root $name
  if (-not (Test-Path $full)) { continue }
  if ((Get-Item $full).PSIsContainer) { Add-Tree $full $name }
  else { $files += [pscustomobject]@{ Full = $full; Rel = $name } }
}

$xpi = Join-Path $root "skribbl-solver.xpi"
if (Test-Path $xpi) { Remove-Item $xpi -Force }
$zip = [System.IO.Compression.ZipFile]::Open($xpi, [System.IO.Compression.ZipArchiveMode]::Create)
foreach ($f in $files) {
  [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
    $zip,
    $f.Full,
    $f.Rel,
    [System.IO.Compression.CompressionLevel]::Optimal
  )
}
$zip.Dispose()
Write-Host "Wrote $xpi"
Get-Item $xpi | Format-List FullName, Length, LastWriteTime
