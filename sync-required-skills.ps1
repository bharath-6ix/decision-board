param(
    [string]$EnvironmentUrl = 'https://bharath-demo-lab.crm.dynamics.com',
    [switch]$WhatIf
)

# Copies each work order's required skill(s) from its resource requirement into the plain-text
# cr5c8_requiredskill column on the work order, which the Decision Board reads.
# Run it after creating work orders or changing requirement skills.
$ErrorActionPreference = 'Stop'
$request = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env:PATH = 'C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin;C:\Program Files (x86)\Microsoft SDKs\Azure\CLI2\wbin;' + $env:PATH
$body = Join-Path ([IO.Path]::GetTempPath()) 'required-skill-patch.json'

function Read-Rows($path) {
    $result = (& node $request $EnvironmentUrl GET $path | ConvertFrom-Json)
    if ($result.status -ne 200) { throw "Read failed for ${path}: $($result | ConvertTo-Json -Compress)" }
    $result.data.value
}

$skills = Read-Rows 'msdyn_requirementcharacteristics?$select=msdyn_name,_msdyn_workorder_value,statecode' | Where-Object statecode -eq 0
$orders = Read-Rows 'msdyn_workorders?$select=msdyn_name,cr5c8_requiredskill&$orderby=msdyn_name'
$changed = 0
foreach ($order in $orders) {
    $names = @($skills | Where-Object { $_._msdyn_workorder_value -eq $order.msdyn_workorderid } |
        ForEach-Object { "$($_.msdyn_name)".Trim() } | Where-Object { $_ } | Sort-Object -Unique)
    if ($names.Count -eq 0) { Write-Output "SKIP  $($order.msdyn_name): no requirement skill recorded"; continue }
    $value = $names -join ', '
    if ($order.cr5c8_requiredskill -eq $value) { continue }
    Write-Output "SET   $($order.msdyn_name): '$($order.cr5c8_requiredskill)' -> '$value'"
    $changed++
    if ($WhatIf) { continue }
    @{ cr5c8_requiredskill = $value } | ConvertTo-Json -Compress | Set-Content $body -Encoding utf8
    $response = & node $request $EnvironmentUrl PATCH "msdyn_workorders($($order.msdyn_workorderid))" --body "@$body" | ConvertFrom-Json
    if ($response.status -ge 300) { throw "Update failed for $($order.msdyn_name): $($response | ConvertTo-Json -Compress)" }
}
Remove-Item $body -ErrorAction SilentlyContinue
Write-Output "$changed work order(s) $(if ($WhatIf) { 'would change' } else { 'updated' }); $($orders.Count) checked."
