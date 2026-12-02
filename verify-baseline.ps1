param(
    [string]$EnvironmentUrl = 'https://bharath-demo-lab.crm.dynamics.com'
)

$ErrorActionPreference = 'Stop'
$request = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env:PATH = 'C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin;C:\Program Files (x86)\Microsoft SDKs\Azure\CLI2\wbin;' + $env:PATH
$checks = @(
    @{
        Name = 'workorders'
        Id = 'msdyn_workorderid'
        Query = 'msdyn_workorders?$select=msdyn_workorderid,msdyn_name,modifiedon,msdyn_systemstatus,msdyn_timefrompromised,msdyn_timetopromised&$orderby=msdyn_name'
    },
    @{
        Name = 'bookings'
        Id = 'bookableresourcebookingid'
        Query = 'bookableresourcebookings?$select=bookableresourcebookingid,modifiedon,starttime,endtime,_resource_value,_msdyn_workorder_value,_bookingstatus_value'
    },
    @{
        Name = 'parts'
        Id = 'cr5c8_partsorderid'
        Query = 'cr5c8_partsorders?$select=cr5c8_partsorderid,modifiedon,cr5c8_status,cr5c8_quantity,cr5c8_expecteddate'
    }
)

foreach ($check in $checks) {
    $before = Get-Content (Join-Path $PSScriptRoot "baseline-$($check.Name).json") -Raw | ConvertFrom-Json
    $raw = & node $request $EnvironmentUrl GET $check.Query
    if ($LASTEXITCODE -ne 0) { throw "Could not read $($check.Name): $raw" }
    $after = $raw | ConvertFrom-Json
    if ($before.status -ne 200 -or $after.status -ne 200) { throw "Read failed for $($check.Name)" }
    if ($before.data.'@odata.nextLink' -or $after.data.'@odata.nextLink') { throw "Incomplete baseline read for $($check.Name)" }
    $id = $check.Id
    $oldRows = @($before.data.value | Sort-Object -Property $id)
    $newRows = @($after.data.value | Sort-Object -Property $id)
    if ($oldRows.Count -ne $newRows.Count) { throw "Record count changed for $($check.Name)" }
    foreach ($old in $oldRows) {
        $new = $newRows | Where-Object { $_.$id -eq $old.$id }
        if (-not $new) { throw "Missing record $($old.$id)" }
        foreach ($property in $old.PSObject.Properties) {
            if ($property.Name -eq '@odata.etag') { continue }
            if ($property.Value -ne $new.($property.Name)) {
                throw "$($check.Name) $($old.$id): $($property.Name) changed."
            }
        }
    }
    Write-Output "PASS: $($check.Name) - $($oldRows.Count) original records unchanged."
}
