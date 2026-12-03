param(
    [string]$EnvironmentUrl = 'https://bharath-demo-lab.crm.dynamics.com',
    [string]$OutputPath = 'runtime-fixtures.json'
)
$ErrorActionPreference = 'Stop'
$request = 'C:\Users\bharath.chandar\.copilot\installed-plugins\power-platform-skills\model-apps\scripts\dataverse-request.js'
$env:PATH = 'C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin;C:\Program Files (x86)\Microsoft SDKs\Azure\CLI2\wbin;' + $env:PATH
$plan = Get-Content (Join-Path $PSScriptRoot 'runtime-query-plan.json') -Raw | ConvertFrom-Json
$fixtures = @{}
foreach ($entry in $plan) {
    $table = $entry.table
    $metadataRaw = & node $request $EnvironmentUrl GET "EntityDefinitions(LogicalName='$table')?`$select=EntitySetName"
    if ($LASTEXITCODE -ne 0) { throw "Metadata read failed: $table" }
    $metadata = $metadataRaw | ConvertFrom-Json
    if ($metadata.status -ne 200) { throw "Metadata read failed: $table" }
    $entitySet = $metadata.data.EntitySetName
    $query = "$entitySet" + '?$select=' + ($entry.query.select -join ',')
    $raw = & node $request $EnvironmentUrl GET $query
    if ($LASTEXITCODE -ne 0) { throw "Actual page query failed: $table - $raw" }
    $result = $raw | ConvertFrom-Json
    if ($result.status -ne 200) { throw "Actual page query failed: $table" }
    if ($result.data.'@odata.nextLink') { throw "Fixture pagination required: $table" }
    $fixtures[$table] = @($result.data.value)
    Write-Output "PASS: $table query - $(@($result.data.value).Count) rows."
}
$outputFile = if ([IO.Path]::IsPathRooted($OutputPath)) { $OutputPath } else { Join-Path $PSScriptRoot $OutputPath }
$fixtures | ConvertTo-Json -Depth 20 | Set-Content $outputFile -Encoding utf8
