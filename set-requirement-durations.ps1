[CmdletBinding()]
param([switch]$WhatIf)
# Gives the resource requirements of work orders 00013-00020 a duration so they count as open requirements.
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
$tmp = Join-Path $env:TEMP 'requirement-duration.json'

function Call($method, $path, $body) {
    if ($WhatIf -and $method -ne 'GET') { Write-Host "WHATIF $method $path $($body | ConvertTo-Json -Compress)"; return $null }
    $args_ = @($plugin, $env_, $method, $path)
    if ($body) { [IO.File]::WriteAllText($tmp, ($body | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false)); $args_ += @('--body', "@$tmp") }
    $out = node @args_ | ConvertFrom-Json
    if ($out.status -ge 300) { throw "$method $path failed: $($out | ConvertTo-Json -Depth 5 -Compress)" }
    return $out.data
}

$minutes = [ordered]@{ '00013' = 60; '00014' = 120; '00015' = 60; '00016' = 60; '00017' = 120; '00018' = 60; '00019' = 60; '00020' = 60 }
$orders = @{}
foreach ($row in (Call GET 'msdyn_workorders?$select=msdyn_name,msdyn_workorderid').value) { $orders[$row.msdyn_name] = $row.msdyn_workorderid }
foreach ($number in $minutes.Keys) {
    $rows = @((Call GET "msdyn_resourcerequirements?`$select=msdyn_resourcerequirementid,msdyn_duration&`$filter=_msdyn_workorder_value eq $($orders[$number])").value)
    if ($rows.Count -ne 1) { throw "WO $number has $($rows.Count) requirements; expected 1" }
    if ($rows[0].msdyn_duration) { Write-Host "skip $number (duration already $($rows[0].msdyn_duration))"; continue }
    Call PATCH "msdyn_resourcerequirements($($rows[0].msdyn_resourcerequirementid))" @{ msdyn_duration = $minutes[$number] } | Out-Null
    Write-Host "WO $number -> $($minutes[$number]) minutes"
}
