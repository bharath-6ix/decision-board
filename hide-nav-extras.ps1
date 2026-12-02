[CmdletBinding()]
param([switch]$Show)
# Hides (or with -Show restores) the Home, Recent and Pinned items in the Decision Board left pane.
# The app builder does not manage these three sitemap flags, so re-run this after any full build that rewrites the sitemap.
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
$sitemapId = '19e13b70-d342-4c50-a6b4-823d55d33425'
$appId = '607bfdb9-fa69-45ac-a0dd-1ab09b581b53'
$visible = [bool]$Show

function Send($method, $path, $body) {
    $file = Join-Path $env:TEMP 'hide-nav-body.json'
    $args_ = @($plugin, $env_, $method, $path)
    if ($body) { [IO.File]::WriteAllText($file, ($body | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false)); $args_ += @('--body', "@$file") }
    $out = node @args_ | ConvertFrom-Json
    if ($out.status -ge 300) { throw "$method $path failed: $($out | ConvertTo-Json -Depth 5 -Compress)" }
    return $out.data
}

# Dataverse rejects a flag-only update ("The site map is empty"), so the XML is sent back with the flags.
$xml = (Send GET "sitemaps($sitemapId)?`$select=sitemapxml").sitemapxml
Send PATCH "sitemaps($sitemapId)" @{ sitemapxml = $xml; showhome = $visible; showrecents = $visible; showpinned = $visible } | Out-Null
$description = (Send GET "appmodules($appId)?`$select=description").description
# Touching the app module changes its version, which makes open sessions reload the navigation.
Send PATCH "appmodules($appId)" @{ description = $description } | Out-Null
Send POST 'PublishXml' @{ ParameterXml = "<importexportxml><sitemaps><sitemap>{$sitemapId}</sitemap></sitemaps><appmodules><appmodule>{$appId}</appmodule></appmodules></importexportxml>" } | Out-Null
$state = Send GET "sitemaps($sitemapId)?`$select=showhome,showrecents,showpinned"
"Home=$($state.showhome) Recent=$($state.showrecents) Pinned=$($state.showpinned)"
