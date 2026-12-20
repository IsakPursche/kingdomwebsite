<#
Scans tracked text files for em dashes and en dashes.
Exits 1 and lists file:line for each match found; exits 0 if clean.
#>

$emDash = [char]0x2014
$enDash = [char]0x2013
$pattern = "[$emDash$enDash]"

$files = git ls-files

$violations = @()

foreach ($file in $files) {
    if (-not (Test-Path $file -PathType Leaf)) {
        continue
    }

    $lines = Select-String -Path $file -Pattern $pattern -Encoding utf8 -ErrorAction SilentlyContinue

    foreach ($line in $lines) {
        $violations += [PSCustomObject]@{
            File = $file
            Line = $line.LineNumber
            Text = $line.Line.Trim()
        }
    }
}

if ($violations.Count -gt 0) {
    Write-Host "Found em dash or en dash characters:" -ForegroundColor Red
    foreach ($v in $violations) {
        Write-Host ("  {0}:{1}: {2}" -f $v.File, $v.Line, $v.Text)
    }
    exit 1
}

Write-Host "No em dashes or en dashes found." -ForegroundColor Green
exit 0
