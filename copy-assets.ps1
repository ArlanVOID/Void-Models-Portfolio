$folders = @('Hero Section', 'Reviews', 'Highlights', 'Last Projects', 'Zero Studio', 'Magnaverse', 'Rodapé', 'LOGOS e ICONS')
foreach ($f in $folders) {
    $dest = "public\assets\$f"
    if (Test-Path $f) {
        New-Item -ItemType Directory -Force -Path $dest | Out-Null
        Copy-Item -Path "$f\*" -Destination $dest -Recurse -Force
        Write-Host "Copied $f to $dest"
    }
}
