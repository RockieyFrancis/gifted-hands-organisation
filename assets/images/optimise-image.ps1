$ErrorActionPreference = "Stop"

$source = Join-Path (Get-Location).Path "assets\images"

if (-not (Test-Path $source -PathType Container)) {
    throw "Cannot find assets\images. Check that you are in the project root."
}

# Make a timestamped backup outside the repository.
$parent = Split-Path (Get-Location).Path -Parent
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path $parent "gho-images-backup-$stamp"
$stage = Join-Path $parent "gho-images-stage-$stamp"

Copy-Item $source $backup -Recurse
New-Item -ItemType Directory -Path $stage | Out-Null

$files = Get-ChildItem $source -File -Recurse |
    Where-Object { $_.Extension.ToLower() -in @(".jpg", ".jpeg", ".png", ".webp") }

$processed = 0
$replaced = 0
$failed = 0
$originalBytes = 0
$finalBytes = 0

foreach ($file in $files) {
    $relative = $file.FullName.Substring($source.Length).TrimStart('\')
    $output = Join-Path $stage $relative
    New-Item -ItemType Directory -Path (Split-Path $output) -Force | Out-Null

    $originalBytes += $file.Length

    try {
        $ext = $file.Extension.ToLower()

        if ($ext -in @(".jpg", ".jpeg")) {
            & magick $file.FullName -auto-orient -resize "2000x2000>" -quality 82 $output
        }
        elseif ($ext -eq ".webp") {
            & magick $file.FullName -auto-orient -resize "2000x2000>" -quality 82 $output
        }
        else {
            & magick $file.FullName -auto-orient -resize "2000x2000>" -define "png:compression-level=9" $output
        }

        if ($LASTEXITCODE -ne 0 -or -not (Test-Path $output)) {
            throw "ImageMagick failed"
        }

        # Never replace an image with a larger file.
        if ((Get-Item $output).Length -lt $file.Length) {
            Copy-Item $output $file.FullName -Force
            $replaced++
        }

        $finalBytes += (Get-Item $file.FullName).Length
        $processed++
    }
    catch {
        Write-Warning "Could not process $relative : $_"
        $failed++
        $finalBytes += $file.Length
    }
}

# Restore the backup if anything unexpected happened before reporting.
Write-Host "`nFinished processing."
Write-Host "Images processed: $processed"
Write-Host "Images replaced with smaller versions: $replaced"
Write-Host "Images skipped/failed: $failed"
Write-Host ("Processed originals: {0:N2} MB" -f ($originalBytes / 1MB))
Write-Host ("Current processed files: {0:N2} MB" -f ($finalBytes / 1MB))
Write-Host "Backup: $backup"
Write-Host "Staged outputs: $stage"