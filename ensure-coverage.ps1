[CmdletBinding()]
param([switch]$WhatIf)
# Closes coverage gaps so every work order has at least 3 eligible technicians (required skill + service territory).
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
$tmp = Join-Path $env:TEMP 'ensure-coverage-body.json'

function Call($method, $path, $body) {
    if ($WhatIf -and $method -ne 'GET') { Write-Host "WHATIF $method $path"; return $null }
    $args_ = @($plugin, $env_, $method, $path)
    if ($body) { [IO.File]::WriteAllText($tmp, ($body | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false)); $args_ += @('--body', "@$tmp") }
    $out = node @args_ | ConvertFrom-Json
    if ($out.status -ge 300) { throw "$method $path failed: $($out | ConvertTo-Json -Depth 5 -Compress)" }
    return $out.data
}

$chars = @{}
foreach ($row in (Call GET 'characteristics?$select=name,characteristicid').value) { $chars[$row.name] = $row.characteristicid }
$resources = @{}
foreach ($row in (Call GET 'bookableresources?$select=name,bookableresourceid').value) { $resources[$row.name] = $row.bookableresourceid }
$existing = @{}
foreach ($row in (Call GET 'bookableresourcecharacteristics?$select=_resource_value,_characteristic_value').value) { $existing["$($row._resource_value)|$($row._characteristic_value)"] = $true }

$additions = [ordered]@{
    'Electrical'            = 'Jamal Ahmed', 'Noah Tremblay'
    'Hardware Installation' = 'Daniel Okafor'
    'Carpentry'             = 'Carlos Mendes', 'Mei Lin Chen'
    'Assembly'              = 'Sofia Petrov'
}
foreach ($skill in $additions.Keys) {
    foreach ($person in $additions[$skill]) {
        if ($existing.ContainsKey("$($resources[$person])|$($chars[$skill])")) { Write-Host "skip $person / $skill (exists)"; continue }
        Call POST 'bookableresourcecharacteristics' @{
            'Resource@odata.bind' = "/bookableresources($($resources[$person]))"
            'Characteristic@odata.bind' = "/characteristics($($chars[$skill]))"
        } | Out-Null
        Write-Host "added $skill -> $person"
    }
}
