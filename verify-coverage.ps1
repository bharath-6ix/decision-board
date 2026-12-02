[CmdletBinding()]
param([int]$Minimum = 3)
# Lists the eligible technicians (required skill + service territory) for every work order; exits 1 if any has fewer than $Minimum.
$ErrorActionPreference = 'Stop'
$plugin = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env_ = 'https://bharath-demo-lab.crm.dynamics.com'
function Get-Rows($path) { (node $plugin $env_ GET $path | ConvertFrom-Json).data.value }

$territory = @{}; Get-Rows 'territories?$select=name,territoryid' | ForEach-Object { $territory[$_.territoryid] = $_.name -replace '^Toronto ', '' }
$resource = @{}; Get-Rows 'bookableresources?$select=name,bookableresourceid&$filter=statecode eq 0' | ForEach-Object { $resource[$_.bookableresourceid] = $_.name }
$skillName = @{}; Get-Rows 'characteristics?$select=name,characteristicid' | ForEach-Object { $skillName[$_.characteristicid] = $_.name }
$skills = @{}; Get-Rows 'bookableresourcecharacteristics?$select=_resource_value,_characteristic_value' | ForEach-Object { $skills[$resource[$_._resource_value]] += @($skillName[$_._characteristic_value]) }
$territories = @{}; Get-Rows 'msdyn_resourceterritories?$select=_msdyn_resource_value,_msdyn_territory_value' | ForEach-Object { $territories[$resource[$_._msdyn_resource_value]] += @($territory[$_._msdyn_territory_value]) }

$failures = 0
foreach ($order in (Get-Rows 'msdyn_workorders?$select=msdyn_name,cr5c8_requiredskill,_msdyn_serviceterritory_value&$filter=statecode eq 0&$orderby=msdyn_name')) {
    $site = $territory[$order._msdyn_serviceterritory_value]
    $required = @(($order.cr5c8_requiredskill -split '[,;]') | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    $eligible = @($resource.Values | Where-Object {
        $person = $_
        $territories[$person] -contains $site -and -not ($required | Where-Object { $skills[$person] -notcontains $_ })
    } | Sort-Object)
    $flag = if ($eligible.Count -lt $Minimum) { $failures++; 'FAIL' } else { 'ok  ' }
    '{0} {1} {2,-22} {3,-8} n={4}  {5}' -f $flag, $order.msdyn_name, ($required -join ', '), $site, $eligible.Count, ($eligible -join ', ')
}
if ($failures) { Write-Host "$failures work order(s) have fewer than $Minimum eligible technicians."; exit 1 }
Write-Host "PASS: every work order has at least $Minimum eligible technicians."
