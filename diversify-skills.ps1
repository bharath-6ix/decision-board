[CmdletBinding()]
param([switch]$WhatIf)
# Adds three skills, assigns them to technicians, and re-points each work order's requirement skill.
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
$tmp = Join-Path $env:TEMP 'diversify-body.json'

function Call($method, $path, $body) {
    if ($WhatIf -and $method -ne 'GET') { Write-Host "WHATIF $method $path $body"; return $null }
    $args_ = @($plugin, $env_, $method, $path)
    if ($body) { [IO.File]::WriteAllText($tmp, ($body | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false)); $args_ += @('--body', "@$tmp") }
    $out = node @args_ | ConvertFrom-Json
    if ($out.status -ge 300) { throw "$method $path failed: $($out | ConvertTo-Json -Depth 5 -Compress)" }
    return $out.data
}

$chars = @{}
foreach ($row in (Call GET 'characteristics?$select=name,characteristicid').value) { $chars[$row.name] = $row.characteristicid }
foreach ($name in 'Delivery & Logistics', 'Carpentry', 'Hardware Installation') {
    if (-not $chars.ContainsKey($name)) {
        Call POST 'characteristics' @{ name = $name; characteristictype = 1 } | Out-Null
        Write-Host "created characteristic $name"
    }
}
if (-not $WhatIf) {
    $chars = @{}
    foreach ($row in (Call GET 'characteristics?$select=name,characteristicid').value) { $chars[$row.name] = $row.characteristicid }
}

$resources = @{}
foreach ($row in (Call GET 'bookableresources?$select=name,bookableresourceid').value) { $resources[$row.name] = $row.bookableresourceid }
$existing = @{}
foreach ($row in (Call GET 'bookableresourcecharacteristics?$select=_resource_value,_characteristic_value').value) { $existing["$($row._resource_value)|$($row._characteristic_value)"] = $true }

$assign = [ordered]@{
    'Delivery & Logistics' = 'Carlos Mendes', 'Noah Tremblay', 'Ethan Brooks', 'Jamal Ahmed'
    'Carpentry'            = 'Daniel Okafor', 'Sarah Jones', 'Mike Smith'
    'Hardware Installation' = 'Mike Smith', 'Ethan Brooks', 'Mei Lin Chen', 'Carlos Mendes'
}
foreach ($skill in $assign.Keys) {
    foreach ($person in $assign[$skill]) {
        $key = "$($resources[$person])|$($chars[$skill])"
        if ($existing.ContainsKey($key)) { Write-Host "skip $person / $skill (exists)"; continue }
        Call POST 'bookableresourcecharacteristics' @{
            'Resource@odata.bind' = "/bookableresources($($resources[$person]))"
            'Characteristic@odata.bind' = "/characteristics($($chars[$skill]))"
        } | Out-Null
        Write-Host "assigned $skill -> $person"
    }
}

$mapping = @{
    '00002' = 'Delivery & Logistics'; '00011' = 'Delivery & Logistics'; '00020' = 'Delivery & Logistics'
    '00004' = 'Carpentry'; '00006' = 'Carpentry'; '00013' = 'Carpentry'
    '00008' = 'Hardware Installation'; '00010' = 'Hardware Installation'; '00012' = 'Hardware Installation'; '00019' = 'Hardware Installation'
}
$orders = @{}
foreach ($row in (Call GET 'msdyn_workorders?$select=msdyn_name,msdyn_workorderid').value) { $orders[$row.msdyn_name] = $row.msdyn_workorderid }
foreach ($number in ($mapping.Keys | Sort-Object)) {
    $skill = $mapping[$number]
    $rows = (Call GET "msdyn_requirementcharacteristics?`$select=msdyn_requirementcharacteristicid&`$filter=_msdyn_workorder_value eq $($orders[$number])").value
    if (@($rows).Count -ne 1) { throw "WO $number has $(@($rows).Count) requirement characteristic rows; expected 1" }
    Call PATCH "msdyn_requirementcharacteristics($($rows[0].msdyn_requirementcharacteristicid))" @{
        'msdyn_Characteristic@odata.bind' = "/characteristics($($chars[$skill]))"
    } | Out-Null
    Call PATCH "msdyn_workorders($($orders[$number]))" @{ cr5c8_requiredskill = $skill } | Out-Null
    Write-Host "WO $number -> $skill"
}
