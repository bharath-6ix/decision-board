[CmdletBinding()]
param([switch]$WhatIf)
# Makes the technicians' skill sets distinct (2-3 skills each); Mike, Sarah, Jamal, Daniel and Ethan are not touched.
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
$tmp = Join-Path $env:TEMP 'diversify-resources-body.json'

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
$rows = (Call GET 'bookableresourcecharacteristics?$select=bookableresourcecharacteristicid,_resource_value,_characteristic_value').value

$desired = [ordered]@{
    'Aisha Rahman'  = 'Fabric Repair', 'Carpentry'
    'Carlos Mendes' = 'Delivery & Logistics', 'Hardware Installation'
    'Mei Lin Chen'  = 'Fabric Repair', 'Hardware Installation'
    'Noah Tremblay' = 'Delivery & Logistics', 'Hardware Installation'
    'Sofia Petrov'  = 'Fabric Repair', 'Delivery & Logistics'
}
foreach ($person in $desired.Keys) {
    $id = $resources[$person]
    $want = @($desired[$person] | ForEach-Object { $chars[$_] })
    $have = @($rows | Where-Object { $_._resource_value -eq $id })
    foreach ($row in $have) {
        if ($want -notcontains $row._characteristic_value) {
            Call DELETE "bookableresourcecharacteristics($($row.bookableresourcecharacteristicid))" | Out-Null
            Write-Host "removed $person / $(($chars.GetEnumerator() | Where-Object Value -eq $row._characteristic_value).Name)"
        }
    }
    foreach ($skill in $desired[$person]) {
        if (-not ($have | Where-Object { $_._characteristic_value -eq $chars[$skill] })) {
            Call POST 'bookableresourcecharacteristics' @{
                'Resource@odata.bind' = "/bookableresources($id)"
                'Characteristic@odata.bind' = "/characteristics($($chars[$skill]))"
            } | Out-Null
            Write-Host "added $person / $skill"
        }
    }
}
