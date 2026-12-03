<#
.SYNOPSIS
  KAI Phase 4B: show the production build to a phone or tablet on the same trusted Wi-Fi.

.DESCRIPTION
  Serves the last `pnpm build` (or `pnpm build:pages` with -Pages) with `vite preview`, bound to
  this laptop's Wi-Fi address only (not to every interface), on port 4227 by default, until you
  press Ctrl+C. It refuses to start when Windows marks that Wi-Fi network as Public (a cafe, a
  hotel), and it never changes the firewall, the router or any network setting. Nothing is
  uploaded and no tunnel is opened: only devices on the same Wi-Fi can reach the address, and
  only while this window is running.

  The first time Node.js listens on the Wi-Fi, Windows may ask whether to allow it. Tick
  "Private networks" only, never "Public networks". See PROJECT_STATUS.md (Phase 4B) for the
  full instructions, how to stop, and how to remove the permission afterwards.

.PARAMETER Port
  Port to serve on (default 4227; 4226 is the local-only review preview).

.PARAMETER Pages
  Serve the GitHub Pages build (BASE_PATH=/kai-chocolate) instead of the root build.

.PARAMETER DryRun
  Check the network and print the address that would be used, without serving anything.

.EXAMPLE
  pnpm build
  powershell -ExecutionPolicy Bypass -File scripts/preview-lan.ps1
#>
param(
  [int]$Port = 4227,
  [switch]$Pages,
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)

# The Wi-Fi connection Windows is using now, and the category it has given it.
$profiles = @(Get-NetConnectionProfile | Where-Object {
    $_.IPv4Connectivity -ne 'Disconnected' -and $_.InterfaceAlias -match 'Wi-?Fi|WLAN|Wireless'
  })
if ($profiles.Count -eq 0) {
  Write-Error 'No connected Wi-Fi found. Join the same Wi-Fi as the phone and try again.'
}
$wifi = $profiles[0]
if ($wifi.NetworkCategory -eq 'Public') {
  $message = ("Windows marks '{0}' as a Public network, so nothing will be served on it. " +
    'If this is your own trusted home Wi-Fi, mark it Private first ' +
    '(Settings > Network & internet > Wi-Fi > {0} > Network profile type: Private network).') -f $wifi.Name
  Write-Error $message
}
$address = (Get-NetIPAddress -InterfaceIndex $wifi.InterfaceIndex -AddressFamily IPv4 |
    Where-Object { $_.PrefixOrigin -ne 'WellKnown' } | Select-Object -First 1).IPAddress
if (-not $address) { Write-Error 'The Wi-Fi connection has no IPv4 address.' }

$path = if ($Pages) { '/kai-chocolate/' } else { '/' }
$url = "http://${address}:${Port}${path}"
if (-not (Test-Path 'build/index.html')) {
  Write-Error 'No build found. Run "pnpm build" (or "pnpm build:pages" with -Pages) first.'
}

Write-Host ''
Write-Host "Wi-Fi: $($wifi.Name) ($($wifi.NetworkCategory))"
Write-Host "Open on the phone or tablet (same Wi-Fi):  $url"
Write-Host 'Stop: press Ctrl+C in this window (closing the window also stops it).'
Write-Host ''
if ($DryRun) { Write-Host 'Dry run: nothing is being served.'; exit 0 }

if ($Pages) { $env:BASE_PATH = '/kai-chocolate' } else { Remove-Item Env:BASE_PATH -ErrorAction SilentlyContinue }
pnpm exec vite preview --host $address --port $Port --strictPort
