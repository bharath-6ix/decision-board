const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'app-spec.json'), 'utf8'));
const filename = path.join(__dirname, spec.pages.find(page => page.key === 'command-center').source.codeFile);
const source = fs.readFileSync(filename, 'utf8');
const result = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: true
  },
  fileName: filename,
  reportDiagnostics: true
});
assert.equal((result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error).length, 0);
const compiled = new Module(filename, module);
compiled.filename = filename;
compiled.paths = module.paths;
global.window = {};
compiled._compile(result.outputText, filename);
const rules = compiled.exports;

const loadFixtures = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'runtime-fixtures.json'), 'utf8').replace(/^\uFEFF/, ''));

test('all documented pure rule helpers are exported', () => {
  for (const name of ['intervalsOverlap', 'validatePromiseWindow', 'classifyCandidate', 'rankUnscheduled',
    'buildCustomerStatus', 'sortQueueRows', 'attentionReasons', 'coverageFor']) {
    assert.equal(typeof rules[name], 'function', name);
  }
});

test('interval overlap uses half-open intervals', () => {
  assert.equal(rules.intervalsOverlap('2026-10-08T12:00:00Z', '2026-10-08T13:00:00Z', '2026-10-08T13:00:00Z', '2026-10-08T14:00:00Z'), false);
  assert.equal(rules.intervalsOverlap('2026-10-08T12:00:00Z', '2026-10-08T13:00:00Z', '2026-10-08T12:59:59Z', '2026-10-08T14:00:00Z'), true);
  assert.equal(rules.intervalsOverlap(null, null, 1, 2), false);
});

test('promise windows distinguish complete and missing evidence', () => {
  assert.equal(rules.validatePromiseWindow('2026-10-08T12:00:00Z', '2026-10-08T16:00:00Z').state, 'valid');
  assert.equal(rules.validatePromiseWindow('2026-10-08T12:00:00Z', null).state, 'partial');
  assert.notEqual(rules.validatePromiseWindow('2026-10-08T16:00:00Z', '2026-10-08T12:00:00Z').state, 'valid');
});

test('candidate classification never treats missing skills or availability as confirmed', () => {
  const base = {
    requirementsKnown: true, requiredSkills: ['electrical'], resourceSkillsKnown: true,
    resourceSkills: ['electrical'], proficiencyRequired: false, proficiencyComparable: true,
    territoryRequired: true, territoryKnown: true, territoryMatch: true,
    bookingsKnown: true, bookingConflict: false, timeOffKnown: true, timeOffConflict: false,
    activeResource: true
  };
  assert.equal(rules.classifyCandidate(base).classification, 'potential');
  assert.equal(rules.classifyCandidate({ ...base, resourceSkills: ['assembly'] }).classification, 'excluded');
  assert.equal(rules.classifyCandidate({ ...base, timeOffKnown: false }).classification, 'unknown');
  assert.equal(rules.classifyCandidate({ ...base, bookingConflict: true }).classification, 'excluded');
  assert.equal(rules.classifyCandidate({ ...base, territoryMatch: false }).classification, 'excluded');
});

test('page source performs no writes and no unsafe evaluation', () => {
  const forbidden = [
    /dataApi\.(?:createRow|updateRow|deleteRow|createRecord|updateRecord|deleteRecord)\s*\(/,
    /\bfetch\s*\(/,
    /\beval\s*\(/,
    /new\s+Function\s*\(/
  ];
  for (const pattern of forbidden) assert.equal(pattern.test(source), false, String(pattern));
});

test('unscheduled queue ranks recorded priority then deadline and preserves uncertainty', () => {
  const priorities = ['High', 'Medium'].map((label, index) => ({ msdyn_priorityid: `p${index}`, msdyn_name: label, statecode: 0 }));
  const order = (id, priority, end) => ({ msdyn_workorderid: id, msdyn_name: id, statecode: 0, _msdyn_priority_value: priority, msdyn_timetopromised: end });
  const orders = [order('medium', 'p1', '2026-10-08T12:00:00Z'),
    order('00009', 'p0', '2026-10-08T17:00:00Z'), order('00008', 'p0', '2026-10-08T16:30:00Z'),
    order('unknown', 'missing', null), order('committed', 'p0', null)];
  const statuses = [{ bookingstatusid: 'scheduled', statecode: 0, status: 2, msdyn_fieldservicestatus: 690970000 }];
  const bookings = [{ _msdyn_workorder_value: 'committed', _bookingstatus_value: 'scheduled', statecode: 0,
    starttime: '2026-10-08T12:00:00Z', endtime: '2026-10-08T13:00:00Z' },
    { _msdyn_workorder_value: 'unknown', _bookingstatus_value: 'missing', statecode: 0 }];
  const ranked = rules.rankUnscheduled(orders, bookings, statuses, priorities);
  assert.deepEqual(ranked.map(row => row.order.msdyn_name), ['00008', '00009', 'medium', 'unknown']);
  assert.match(ranked.at(-1).schedulingEvidence, /incomplete/);
  assert.equal(ranked.at(-1).priority, 'Unknown');
  assert.equal(rules.rankUnscheduled([{ ...orders[0], msdyn_systemstatus: 690970003 }], [], [], priorities).length, 0);
});

test('queue sorting orders every column, keeps ties stable and puts missing due times last', () => {
  const row = (label, customer, priorityRank, deadline, attention = []) =>
    ({ label, customer, priorityRank, deadline, attention, position: Number(label) });
  const rows = [row('00010', 'Beta', 2, 300), row('00002', 'Alpha', 1, 100, ['Parts pending']),
    row('00003', 'Alpha', 3, null), row('00004', 'Gamma', 1, 200)];
  const labels = (key, direction) => rules.sortQueueRows(rows, key, direction).map(item => item.label);
  assert.deepEqual(labels('wo', 'asc'), ['00002', '00003', '00004', '00010']);
  assert.deepEqual(labels('wo', 'desc'), ['00010', '00004', '00003', '00002']);
  assert.deepEqual(labels('customer', 'asc'), ['00002', '00003', '00010', '00004']);
  assert.deepEqual(labels('customer', 'desc'), ['00004', '00010', '00002', '00003']);
  assert.deepEqual(labels('priority', 'asc'), ['00002', '00004', '00010', '00003']);
  assert.deepEqual(labels('priority', 'desc'), ['00003', '00010', '00002', '00004']);
  assert.deepEqual(labels('due', 'asc'), ['00002', '00004', '00010', '00003']);
  assert.deepEqual(labels('due', 'desc'), ['00010', '00004', '00002', '00003']);
  assert.deepEqual(labels('status', 'asc'), ['00002', '00003', '00004', '00010']);
  assert.deepEqual(labels('status', 'desc'), ['00003', '00004', '00010', '00002']);
  assert.deepEqual(rows.map(item => item.label), ['00010', '00002', '00003', '00004'], 'Input must not be mutated');
});

test('needs-attention flags undelivered customer parts and past-due promises only', () => {
  const now = Date.parse('2026-10-20T12:00:00Z');
  const part = status => ({ statecode: 0, cr5c8_status: status });
  assert.deepEqual(rules.attentionReasons({ deadline: now + 1000, now, parts: [] }), []);
  assert.deepEqual(rules.attentionReasons({ deadline: now + 1000, now, parts: [part(500340003)] }), []);
  assert.deepEqual(rules.attentionReasons({ deadline: now + 1000, now, parts: [part(500340000)] }), ['Parts pending']);
  assert.deepEqual(rules.attentionReasons({ deadline: now - 1, now, parts: [] }), ['Past due']);
  assert.deepEqual(rules.attentionReasons({ deadline: now - 1, now, parts: [part(500340001)] }), ['Parts pending', 'Past due']);
  assert.deepEqual(rules.attentionReasons({ deadline: null, now, parts: [{ statecode: 1, cr5c8_status: 500340000 }] }), []);
});

test('cover options exclude technicians without the recorded skill', () => {
  const fixtures = loadFixtures();
  const dataset = rows => ({ rows, partial: false, error: null });
  const snapshot = {
    resources: dataset(fixtures.bookableresource), resourceSkills: dataset(fixtures.bookableresourcecharacteristic),
    characteristics: dataset(fixtures.characteristic), timeOff: dataset(fixtures.msdyn_timeoffrequest),
    resourceTerritories: dataset(fixtures.msdyn_resourceterritory),
  };
  const mike = fixtures.bookableresource.find(row => row.name === 'Mike Smith').bookableresourceid;
  const electrical = fixtures.msdyn_workorder.find(row => row.msdyn_name === '00003');
  const required = rules.resolveRequiredSkills({ order: electrical, requirements: fixtures.msdyn_resourcerequirement,
    skills: fixtures.msdyn_requirementcharacteristic, characteristics: fixtures.characteristic, source: 'test' });
  assert.deepEqual(required.labels, ['Electrical']);
  const result = rules.coverageFor({ order: electrical, absentResourceId: mike, snapshot, required });
  assert.deepEqual(result.requiredSkillLabels, ['Electrical']);
  assert.equal(result.candidates.some(candidate => candidate.resource.bookableresourceid === mike), false);
  assert.ok(result.candidates.length >= 2);
  for (const candidate of result.candidates) {
    assert.equal(candidate.skillMatch, 'no', candidate.resource.name);
    assert.equal(candidate.classification, 'excluded', candidate.resource.name);
    assert.deepEqual(candidate.missingSkills, ['Electrical']);
  }
  const incomplete = rules.coverageFor({ order: electrical, absentResourceId: mike, required,
    snapshot: { ...snapshot, resourceSkills: { rows: [], partial: false, error: 'denied' } } });
  assert.ok(incomplete.candidates.every(candidate => candidate.classification !== 'potential'));
  const unknownRequirement = rules.coverageFor({ order: electrical, absentResourceId: mike, snapshot, required: { ...required, keys: [], labels: [], known: false } });
  assert.ok(unknownRequirement.candidates.every(candidate => candidate.skillMatch === 'unknown'));
});

test('the work order field is the primary source of the required skill', () => {
  const found = rules.requiredSkillsFromField({ cr5c8_requiredskill: ' Electrical ' });
  assert.deepEqual(found.labels, ['Electrical']);
  assert.deepEqual(found.keys, ['electrical']);
  assert.equal(found.source, 'work order field');
  assert.deepEqual(rules.requiredSkillsFromField({ cr5c8_requiredskill: 'Assembly, Electrical; assembly' }).labels, ['Assembly', 'Electrical']);
  assert.equal(rules.requiredSkillsFromField({ cr5c8_requiredskill: '' }), null);
  assert.equal(rules.requiredSkillsFromField({}), null);
  assert.deepEqual(rules.requiredSkillsFromField({ cr5c8_requiredskill: new String('Fabric Repair') }).labels, ['Fabric Repair']);
});

test('required skills are read from the work order requirement on the server and survive unreadable links', async () => {
  const fixtures = loadFixtures();
  const order = fixtures.msdyn_workorder.find(row => row.msdyn_name === '00009');
  const calls = [];
  const serverFilter = (rows, filter) => {
    const [, column, id] = filter.match(/^(\w+) eq ([0-9a-f-]+)$/i);
    return rows.filter(row => String(row[column]).toLowerCase() === id.toLowerCase());
  };
  const dataApi = (transform = row => row) => ({
    queryTable: async (table, query) => {
      calls.push({ table, filter: query.filter });
      const rows = table === 'msdyn_resourcerequirement' ? fixtures.msdyn_resourcerequirement : fixtures.msdyn_requirementcharacteristic;
      return { rows: serverFilter(rows, query.filter).map(transform), hasMoreRows: false };
    },
  });
  const direct = await rules.fetchRequiredSkills(dataApi(), order, fixtures.characteristic);
  assert.deepEqual(direct.labels, ['Fabric Repair']);
  assert.equal(direct.source, 'requirement query');
  assert.equal(direct.known, true);
  assert.equal(calls[0].table, 'msdyn_resourcerequirement');
  assert.match(calls[0].filter, new RegExp(`^_msdyn_workorder_value eq ${order.msdyn_workorderid}$`, 'i'));
  assert.equal(calls[1].table, 'msdyn_requirementcharacteristic');
  assert.match(calls[1].filter, /^_msdyn_resourcerequirement_value eq [0-9a-f-]{36}$/i);
  const blind = await rules.fetchRequiredSkills(dataApi(row => ({ ...row, _msdyn_workorder_value: null, _msdyn_resourcerequirement_value: null,
    _msdyn_characteristic_value: null, msdyn_name: row.msdyn_requirementcharacteristicid ? 'Fabric Repair' : undefined })), order, fixtures.characteristic);
  assert.deepEqual(blind.labels, ['Fabric Repair'], 'Rows returned by a server filter are trusted when their links are unreadable');
  const failing = await rules.fetchRequiredSkills({ queryTable: async () => { throw new Error('denied'); } }, order, fixtures.characteristic);
  assert.equal(failing.known, false);
  assert.match(failing.error, /denied/);
  assert.deepEqual(failing.labels, []);
});

test('string-like values that are not primitive strings still resolve (seen from the host runtime)', () => {
  const dataset = rows => ({ rows, partial: false, error: null });
  const wrapped = value => ({ toJSON: () => value, toString: () => value });
  const variants = {
    boxed: row => ({ ...row, _msdyn_characteristic_value: new String('/characteristic(C1)'),
      '_msdyn_characteristic_value@OData.Community.Display.V1.FormattedValue': new String('Electrical') }),
    wrapper: row => ({ ...row, _msdyn_characteristic_value: wrapped('/characteristic(C1)'),
      '_msdyn_characteristic_value@OData.Community.Display.V1.FormattedValue': wrapped('Electrical') }),
  };
  for (const [name, make] of Object.entries(variants)) {
    const snapshot = {
      requirements: dataset([{ msdyn_resourcerequirementid: 'req', _msdyn_workorder_value: wrapped('/msdyn_workorder(WO-1)') }]),
      requirementSkills: dataset([make({ _msdyn_resourcerequirement_value: wrapped('/msdyn_resourcerequirement(req)') })]),
      characteristics: dataset([{ characteristicid: 'c1', name: 'Electrical', statecode: 0 }]),
    };
    const found = rules.requiredSkillsFor({ msdyn_workorderid: 'wo-1' }, snapshot);
    assert.deepEqual(found.labels, ['Electrical'], name);
    assert.equal(found.requirementRows, 1, name);
  }
});

test('required skills resolve from host-style lookups and report what was loaded when none match', () => {
  const dataset = rows => ({ rows, partial: false, error: null });
  const base = skillRow => ({
    requirements: dataset([{ msdyn_resourcerequirementid: 'AAA', _msdyn_workorder_value: '/msdyn_workorder({WO-1})' }]),
    requirementSkills: dataset([skillRow]),
    characteristics: dataset([{ characteristicid: 'c1', name: 'Electrical', statecode: 0 }]),
  });
  const order = { msdyn_workorderid: 'wo-1' };
  const shapes = {
    path: { _msdyn_resourcerequirement_value: '/msdyn_resourcerequirement(aaa)', _msdyn_characteristic_value: '/characteristic(C1)' },
    object: { _msdyn_resourcerequirement_value: { id: 'aaa' }, _msdyn_characteristic_value: { id: 'C1', name: 'Electrical' } },
    bare: { _msdyn_resourcerequirement_value: 'aaa', msdyn_characteristic: '{C1}' },
  };
  for (const [name, row] of Object.entries(shapes)) {
    const found = rules.requiredSkillsFor(order, base(row));
    assert.deepEqual(found.labels, ['Electrical'], name);
    assert.equal(found.requirementRows, 1, name);
  }
  const unreadable = rules.requiredSkillsFor(order, base({ _msdyn_resourcerequirement_value: 'aaa', _msdyn_characteristic_value: null }));
  assert.deepEqual(unreadable.labels, []);
  assert.equal(unreadable.skillRows, 1);
  assert.match(unreadable.sample, /value=null/);
  const annotated = rules.requiredSkillsFor(order, base({ _msdyn_resourcerequirement_value: 'aaa', _msdyn_characteristic_value: null,
    '_msdyn_characteristic_value@OData.Community.Display.V1.FormattedValue': 'Fabric Repair' }));
  assert.deepEqual(annotated.labels, ['Fabric Repair'], 'Falls back to the formatted skill name when the lookup value is unusable');
  const plain = rules.requiredSkillsFor(order, base({ _msdyn_resourcerequirement_value: 'aaa', _msdyn_characteristic_value: null, msdyn_name: 'Assembly' }));
  assert.deepEqual(plain.labels, ['Assembly'], 'Uses the plain skill name column when no lookup is readable');
  assert.equal(rules.requiredSkillsFor(order, base({ _msdyn_resourcerequirement_value: 'aaa', msdyn_name: 'Assembly', _msdyn_characteristic_value: '/characteristic(C1)' })).labels[0], 'Assembly');
  const none = rules.requiredSkillsFor({ msdyn_workorderid: 'other' }, base(shapes.path));
  assert.deepEqual(none.labels, []);
  assert.equal(none.requirementRows, 0);
});

test('VIP status combines live appointment, account parts and dated call without readiness guarantees', () => {
  const fixtures = loadFixtures();
  const customer = fixtures.account.find(row => row.name === 'Toronto Design House');
  const args = { customerId: customer.accountid, customerName: customer.name, orders: fixtures.msdyn_workorder,
    bookings: fixtures.bookableresourcebooking, statuses: fixtures.bookingstatus, resources: fixtures.bookableresource,
    parts: fixtures.cr5c8_partsorder, contacts: fixtures.contact, calls: fixtures.phonecall, incomplete: false };
  const result = rules.buildCustomerStatus(args);
  for (const pattern of [/00007/, /24-workstation/, /Sarah/, /PO-1001/, /PO-1002/, /On Truck/, /At Warehouse/,
    /Rebecca Lee/, /Opening Day Readiness Check/, /follow-up delivery risk/, /not guaranteed/, /readiness is not confirmed/]) {
    assert.match(result.body, pattern);
  }
  const creationFallback = rules.buildCustomerStatus({ ...args, calls: args.calls.map(call =>
    ({ ...call, actualstart: null, actualend: null, scheduledstart: null })) });
  assert.match(creationFallback.body, /record-created time/);
  assert.ok(result.body.length <= 2000, result.body);
  assert.match(result.body, /^Customer update: Toronto Design House\nWO 00007 — 24-workstation/, 'Heading names the customer and work order');
  for (const title of ['Appointment', 'Parts', 'Latest readiness call', 'Risks', 'Next step']) {
    assert.match(result.body, new RegExp(`\\n\\n${title}\\n• `), `${title} section with bullets`);
  }
  assert.match(result.body, /• PO-1001: 24 × Sit-Stand Workstation Frames — On Truck/);
  assert.match(result.body, /Bharath reviews and communicates/);
  assert.doesNotMatch(result.body, /Priya|\.\./, 'Reviewer is Bharath and sentences end cleanly');
  for (const table of ['msdyn_workorder', 'bookableresourcebooking', 'bookableresource', 'cr5c8_partsorder', 'phonecall', 'contact']) {
    assert.ok(result.sources.some(source => source.startsWith(`${table}:`)), table);
  }
  const missing = rules.buildCustomerStatus({ ...args, bookings: [], calls: [], parts: [], incomplete: true });
  assert.match(missing.body, /No confirmed/);
  assert.match(missing.body, /No related opening/);
  assert.match(missing.body, /incomplete/);
  assert.match(missing.body, /not confirmed/);
  const newCall = { activityid: 'new', subject: 'Opening readiness newer', description: 'Confirm chairs separately.',
    statecode: 0, _regardingobjectid_value: customer.accountid, createdon: '2026-10-20T18:00:00Z' };
  const latest = rules.buildCustomerStatus({ ...args, calls: [...args.calls, newCall] });
  assert.match(latest.body, /Opening readiness newer/);
  assert.ok(latest.sources.includes('phonecall:new'));
});

// Mirrors the live demo data: every booking cancelled, promises moved into the future (Oct 8/9/13 -> +2/+3/+4 days).
function demoFixtures() {
  const fixtures = loadFixtures();
  // Colours as stored on the Field Service priority rows (msdyn_prioritycolor).
  const priorityColors = { Emergency: 'A4262C', High: 'EAA300', Medium: '0078D4', Low: '69797E' };
  fixtures.msdyn_priority = fixtures.msdyn_priority.map(row => ({ ...row, msdyn_prioritycolor: priorityColors[row.msdyn_name] }));
  // The work order carries its required skill as plain text (blank for 00009 so the requirement-query fallback stays covered).
  const names = new Map(fixtures.characteristic.map(row => [row.characteristicid, row.name]));
  const skillByOrder = new Map();
  for (const row of fixtures.msdyn_requirementcharacteristic) skillByOrder.set(row._msdyn_workorder_value, names.get(row._msdyn_characteristic_value));
  fixtures.msdyn_workorder = fixtures.msdyn_workorder.map((row, index) => ({ ...row,
    cr5c8_requiredskill: row.msdyn_name === '00009' ? '' : skillByOrder.get(row.msdyn_workorderid) ?? '',
    // Three jobs share one address so a map dot can hold several jobs.
    msdyn_latitude: index < 3 ? 43.65 : 43.6 + index * 0.01, msdyn_longitude: index < 3 ? -79.4 : -79.5 + index * 0.01 }));
  const canceled = fixtures.bookingstatus.find(row => row.name === 'Canceled').bookingstatusid;
  fixtures.bookableresourcebooking = fixtures.bookableresourcebooking.map(row => ({ ...row, _bookingstatus_value: canceled }));
  const offsets = { 8: 2, 9: 3, 13: 4 };
  const shift = value => {
    const date = new Date(value);
    const target = new Date(Date.now());
    return new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate() + offsets[date.getUTCDate()],
      date.getUTCHours(), date.getUTCMinutes())).toISOString();
  };
  fixtures.msdyn_workorder = fixtures.msdyn_workorder.map(row => ({ ...row,
    msdyn_timefrompromised: shift(row.msdyn_timefrompromised), msdyn_timetopromised: shift(row.msdyn_timetopromised) }));
  // Emulate the host runtime: lookups arrive as "/table(UPPERCASE-GUID)" and some tables omit statecode.
  // Skill lookups are the worst case seen live: the id AND formatted name are empty; only the plain name column is readable.
  const skillNames = new Map(fixtures.characteristic.map(row => [row.characteristicid, row.name]));
  for (const [table, key, nameColumn] of [['msdyn_requirementcharacteristic', '_msdyn_characteristic_value', 'msdyn_name'], ['bookableresourcecharacteristic', '_characteristic_value', 'name']]) {
    fixtures[table] = fixtures[table].map(row => ({ ...row, [nameColumn]: skillNames.get(row[key]), [key]: null }));
  }
  const guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  for (const [table, rows] of Object.entries(fixtures)) {
    fixtures[table] = rows.map(row => Object.fromEntries(Object.entries(row).flatMap(([key, value]) => {
      if (/^_.+_value$/.test(key) && typeof value === 'string' && guid.test(value)) return [[key, `/${key.slice(1, -6)}(${value.toUpperCase()})`]];
      if (key === 'statecode' && ['msdyn_resourcerequirement', 'msdyn_requirementcharacteristic'].includes(table)) return [];
      return [[key, value]];
    })));
  }
  return fixtures;
}

for (const fixtureMode of ['empty', 'live']) {
test(`queue home renders, sorts, filters and opens details against ${fixtureMode} data without any writes`, async () => {
  const keyListeners = new Set();
  const store = new Map();
  const shell = { classes: new Set(), styles: new Map() };
  global.window = {
    addEventListener: (type, listener) => { if (type === 'keydown') keyListeners.add(listener); },
    removeEventListener: (type, listener) => { if (type === 'keydown') keyListeners.delete(listener); },
    localStorage: { getItem: key => (store.has(key) ? store.get(key) : null), setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key) },
  };
  // Minimal stand-in for the Dynamics document so the shell dark-mode override can be observed and its cleanup checked.
  global.document = {
    documentElement: { classList: { add: name => shell.classes.add(name), remove: name => shell.classes.delete(name) } },
    head: { appendChild: node => shell.styles.set(node.id, node) },
    createElement: () => ({ remove() { shell.styles.delete(this.id); } }),
    getElementById: id => shell.styles.get(id) || null,
  };
  const React = require('react');
  const renderer = require('react-test-renderer');
  const queryCalls = [];
  const fixtures = fixtureMode === 'live' ? demoFixtures() : {};
  const runtime = {
    dataApi: {
      queryTable: async (table, query) => {
        queryCalls.push({ table, query });
        return { rows: fixtures[table] || [], hasMoreRows: false };
      },
      createRow: async () => { assert.fail('The page must not write records'); },
      updateRow: async () => { assert.fail('The page must not write records'); },
      deleteRow: async () => { assert.fail('The page must not write records'); },
    }
  };
  const testModule = new Module(filename, module);
  testModule.filename = filename;
  testModule.paths = module.paths;
  const originalRequire = testModule.require.bind(testModule);
  testModule.require = name => {
    if (name !== '@fluentui/react-components') return originalRequire(name);
    const wrap = tag => function Stub({ children, ...props }) { return React.createElement(tag, props, children); };
    return {
      Button: wrap('button'), Input: wrap('input'), Text: wrap('span'),
      FluentProvider: wrap('div'), webLightTheme: {}, webDarkTheme: {},
      Textarea: wrap('textarea'), Spinner: wrap('progress'),
      Checkbox: function Checkbox({ label, checked, onChange }) { return React.createElement('input', { type: 'checkbox', 'aria-label': label, checked, onChange: event => onChange(event, { checked: !checked }) }); },
      tokens: new Proxy({}, { get: () => '#000' }),
      makeStyles: styles => () => Object.fromEntries(Object.keys(styles).map(key => [key, key]))
    };
  };
  testModule._compile(result.outputText, filename);
  const Page = testModule.exports.default;
  assert.ok(Page, `Missing page export; found ${Object.keys(testModule.exports).join(', ')}`);
  let view;
  await renderer.act(async () => {
    view = renderer.create(React.createElement(Page, runtime));
    await new Promise(resolve => setTimeout(resolve, 20));
  });
  const text = node => {
    if (typeof node === 'string') return node;
    if (Array.isArray(node)) return node.map(text).join(' ');
    return node && typeof node === 'object' ? text(node.children || []) : '';
  };
  const flat = node => text(node).replace(/\s+/g, ' ').trim();
  const buttons = () => view.root.findAllByType('button');
  const byLabel = label => buttons().find(node => node.props['aria-label'] === label);
  const byText = value => buttons().find(node => flat(node) === value);
  const click = async target => {
    assert.ok(target, 'Missing control');
    await renderer.act(async () => {
      await target.props.onClick({ stopPropagation() {} });
      await new Promise(resolve => setTimeout(resolve, 15));
    });
  };
  const rowLabels = () => view.root.findAll(node => node.type === 'button' && node.props.className === 'woButton').map(node => flat(node.props.children));
  const sortState = label => view.root.findAllByType('th').find(node => node.props['aria-sort'] && flat(node).startsWith(label)).props['aria-sort'];

  assert.ok(queryCalls.length >= 1, 'Page did not query its runtime');
  const tables = new Set(queryCalls.map(call => call.table));
  for (const table of ['cr5c8_partdependency', 'cr5c8_demoscenario', 'cr5c8_customerbriefing']) {
    assert.equal(tables.has(table), false, `${table} is no longer used by the page`);
  }
  assert.equal(view.root.findAll(node => node.props && node.props.as === 'h1').map(flat)[0], 'Decision Board');
  assert.equal(view.root.findAllByType('iframe').length, 0);
  assert.deepEqual(buttons().filter(node => node.props.role === 'tab').map(flat), ['Queue', 'What if', 'Territories'], 'Only the board view tabs show before a work order is selected');
  const copilot = view.root.findAllByType('a').find(node => flat(node.props.children) === 'Ask Dispatcher Copilot ↗');
  assert.ok(copilot);
  assert.match(copilot.props.href, /f910a8b9-f974-4977-aae0-955647662aa0\/preview$/);
  assert.equal(copilot.props.target, '_blank');
  assert.equal(copilot.props.rel, 'noopener noreferrer');
  assert.equal(copilot.props.className, 'linkCopilot');
  const logo = copilot.findAllByType('svg');
  assert.equal(logo.length, 1, 'Copilot button shows the Copilot logo');
  assert.equal(logo[0].props['aria-hidden'], 'true', 'Logo is decorative; the text labels the button');
  for (const color of ['#109df2', '#8c48ff', '#f2598a', '#ffb152']) assert.ok(source.includes(color), `Copilot brand color ${color}`);
  for (const color of ['#fdd340', '#f9ae00', '#ea8200']) assert.ok(source.includes(color), `Field Service icon color ${color}`);
  assert.ok(source.slice(source.indexOf('linkFieldService: {'), source.indexOf('linkCopilot: {')).includes('fieldServiceGradient'), 'Field Service buttons use the icon palette border');
  const scheduleBoard = view.root.findAllByType('a').find(node => flat(node.props.children) === 'Open Schedule Board ↗');
  assert.ok(scheduleBoard);
  assert.match(scheduleBoard.props.href, /appid=3604f4a2-18bc-f111-aaad-000d3a5badcc&pagetype=entitylist&etn=msdyn_scheduleboardsetting$/);
  assert.equal(scheduleBoard.props.target, '_blank');
  assert.equal(scheduleBoard.props.rel, 'noopener noreferrer');
  const themeSwitch = () => view.root.findAll(node => node.type === 'button' && node.props.role === 'switch')[0];
  assert.ok(themeSwitch(), 'Dark mode switch is in the top bar');
  assert.equal(flat(themeSwitch()), 'Dark mode');
  assert.equal(themeSwitch().props['aria-checked'], false, 'Default is the light theme');
  assert.equal(shell.classes.size + shell.styles.size, 0, 'No shell override in the default theme');
  await click(themeSwitch());
  assert.equal(themeSwitch().props['aria-checked'], true);
  assert.ok(shell.classes.has('decision-board-dark') && shell.styles.has('decision-board-dark-shell'), 'Shell is darkened');
  assert.equal(shell.styles.get('decision-board-dark-shell').textContent, rules.shellDarkCss);
  assert.equal(store.get('decisionBoardTheme'), 'dark', 'Choice is remembered');
  assert.ok(view.root.findAll(node => node.props && node.props['data-decision-board-root'] !== undefined).length > 0, 'Page root is marked for the counter-inversion');
  await click(themeSwitch());
  assert.equal(themeSwitch().props['aria-checked'], false);
  assert.equal(shell.classes.size + shell.styles.size, 0, 'Switching back removes every shell override');
  assert.equal(store.has('decisionBoardTheme'), false, 'Default theme is not stored');
  assert.equal(scheduleBoard.props.className, 'linkFieldService');
  const fieldServiceLogo = scheduleBoard.findAllByType('svg');
  assert.equal(fieldServiceLogo.length, 1, 'Schedule Board button shows the Field Service logo');
  assert.equal(fieldServiceLogo[0].props['aria-hidden'], 'true');
  const priorityStyles = Object.fromEntries(view.root.findAllByType('span')
    .filter(node => /^pill$/.test(node.props.className || '') && ['Emergency', 'High', 'Medium', 'Low'].includes(flat(node.props.children)))
    .map(node => [flat(node.props.children), node.props.style && node.props.style.backgroundColor]));
  const expectedPriorityColors = { Emergency: '#A4262C4D', High: '#EAA3004D', Medium: '#0078D44D', Low: '#69797E4D' };
  for (const [label, color] of Object.entries(priorityStyles)) assert.equal(color, expectedPriorityColors[label], `${label} priority uses the colour stored on the Field Service priority`);
  if (fixtureMode !== 'empty') assert.ok(Object.keys(priorityStyles).length >= 2, 'Priority pills are rendered');

  if (fixtureMode === 'empty') {
    assert.match(flat(view.toJSON()), /No unscheduled work orders were found/);
    assert.deepEqual(rowLabels(), []);
  } else {
    assert.equal(rowLabels().length, 12);
    assert.deepEqual(rowLabels().slice(0, 4), ['WO 00008', 'WO 00009', 'WO 00007', 'WO 00003'], 'High priority first, then due time');
    const kpi = label => flat(buttons().find(node => node.props['aria-pressed'] !== undefined && flat(node).includes(label)));
    assert.match(kpi('Unscheduled'), /^12 /);
    assert.match(kpi('High priority'), /^4 /);
    assert.match(kpi('Needs attention'), /^1 /);

    await click(byText(kpi('Needs attention')));
    assert.deepEqual(rowLabels(), ['WO 00007']);
    await click(byText(kpi('High priority')));
    assert.equal(rowLabels().length, 4);
    await click(byText(kpi('Unscheduled')));
    assert.equal(rowLabels().length, 12);

    assert.match(kpi('Emergency'), /^\d+ /);
    assert.equal(buttons().some(node => node.props['aria-pressed'] !== undefined && flat(node).includes('Thin coverage')), false, 'Thin coverage tile is gone');
    const boardTab = label => view.root.findAll(node => node.type === 'button' && node.props.role === 'tab').find(node => flat(node) === label);
    await click(boardTab('What if'));
    const outSelect = view.root.findAllByType('select').find(node => node.props['aria-label'] === 'Technician who is out');
    const mikeId = view.root.findAllByType('option').find(node => flat(node) === 'Mike Smith').props.value;
    await renderer.act(async () => { outSelect.props.onChange({ target: { value: mikeId } }); });
    assert.match(flat(view.toJSON()), /Simulation on: Mike Smith is out\. Nothing is saved or changed\./);
    assert.match(flat(view.toJSON()), /can take \d+ of 12 jobs/);
    await click(buttons().find(node => flat(node) === 'Reset' && node.props.size !== 'small'));
    assert.doesNotMatch(flat(view.toJSON()), /Simulation on/);
    await click(boardTab('Territories'));
    assert.match(flat(view.toJSON()), /Where the work is/);
    assert.match(flat(view.toJSON()), /OpenStreetMap contributors|Azure Maps|No job locations are recorded/);
    const dotButtons = () => view.root.findAll(node => node.props && node.props.role === 'button' && /at this location, press to/.test(String(node.props['aria-label'] || '')));
    const pinButtons = () => view.root.findAll(node => node.props && node.props.role === 'button' && /, open details$/.test(String(node.props['aria-label'] || '')));
    const cardText = () => flat(view.root.findAll(node => node.props && node.props.role === 'dialog'));
    const crowded = () => dotButtons().find(node => /^3 jobs at this location/.test(node.props['aria-label']));
    assert.ok(crowded(), 'A dot holding three jobs can be pressed');
    assert.equal(pinButtons().length, 0, 'Nothing is expanded at first');
    await click(crowded());
    assert.match(cardText(), /3 jobs at this address/);
    assert.equal(pinButtons().length, 3, 'The dot fans out into one pin per job');
    assert.equal(view.root.findAll(node => node.props && node.props.className === 'mapCardRow').length, 3, 'The list card has one row per job');
    await click(crowded());
    assert.equal(pinButtons().length, 0, 'Pressing the dot again collapses it');
    assert.equal(cardText(), '');
    await renderer.act(async () => { crowded().props.onKeyDown({ key: 'Enter', preventDefault() {}, stopPropagation() {} }); });
    assert.equal(pinButtons().length, 3, 'Enter expands the dot');
    await click(pinButtons()[0]);
    assert.equal(view.root.findAllByType('aside').length, 1, 'Pressing a pin opens that job');
    await click(byText(kpi('High priority')));
    assert.equal(pinButtons().length, 0, 'Choosing a tile collapses the dot');
    assert.match(flat(view.toJSON()), /Showing 4 of 12 jobs for the selected tile/, 'Territories follows the selected tile');
    const cardJobs = () => view.root.findAll(node => node.props && node.props.className === 'territoryCard').map(node => Number((flat(node).match(/(\d+) jobs? ·/) || [0, 0])[1]));
    assert.equal(cardJobs().reduce((sum, count) => sum + count, 0), 4, 'Territory cards count only the filtered jobs');
    await click(byText(kpi('Unscheduled')));
    assert.doesNotMatch(flat(view.toJSON()), /for the selected tile/);
    assert.equal(cardJobs().reduce((sum, count) => sum + count, 0), 12, 'All jobs again');
    await click(boardTab('Queue'));
    assert.equal(rowLabels().length, 12);

    assert.equal(sortState('Customer'), 'none');
    await click(byLabel('Sort by Customer'));
    assert.equal(sortState('Customer'), 'ascending');
    const customers = () => view.root.findAll(node => node.type === 'td' && node.props.className === 'td').map(flat);
    const customerColumn = () => view.root.findAllByType('tr').slice(1).map(row => flat(row.findAllByType('td')[2]));
    const ascending = customerColumn();
    assert.deepEqual(ascending, [...ascending].sort((a, b) => a.localeCompare(b)));
    assert.ok(customers().length > 0);
    await click(byLabel('Sort by Customer'));
    assert.equal(sortState('Customer'), 'descending');
    const descending = customerColumn();
    assert.deepEqual(descending, [...descending].sort((a, b) => b.localeCompare(a)));
    await click(byLabel('Sort by Customer'));
    assert.equal(sortState('Customer'), 'none');
    assert.equal(rowLabels()[0], 'WO 00008', 'Third click returns to the ranked order');

    await click(byLabel('Sort by Work order'));
    assert.equal(rowLabels()[0], 'WO 00001');
    assert.equal(rowLabels().at(-1), 'WO 00012');
    await click(byLabel('Sort by Work order'));
    assert.equal(rowLabels()[0], 'WO 00012');
    await click(byLabel('Sort by Due (ET)'));
    assert.ok(['WO 00001', 'WO 00008'].includes(rowLabels()[0]), `Earliest due first, got ${rowLabels()[0]}`);
    await click(byText('Reset to ranked'));
    assert.equal(rowLabels()[0], 'WO 00008');

    const open = async label => click(view.root.findAll(node => node.type === 'button' && node.props.className === 'woButton' && flat(node.props.children) === label)[0]);
    await open('WO 00007');
    const drawer = () => view.root.findAllByType('aside')[0];
    assert.ok(drawer(), 'Drawer opens for the selected work order');
    const drawerText = () => flat(drawer());
    assert.match(drawerText(), /24-workstation showroom install/);
    assert.match(drawerText(), /Skill needed Assembly/);
    assert.match(drawerText(), /Eligible technicians \d+ with the skill, in this territory/);
    for (const fact of ['Toronto Design House', 'Rebecca Lee', 'PO-1001', 'PO-1002', 'On Truck', 'At Warehouse', 'Parts pending']) {
      assert.ok(drawerText().includes(fact), `Missing customer fact ${fact}`);
    }
    assert.match(drawerText(), /No active appointment recorded/);
    await click(byText('Draft customer update'));
    const draft = view.root.findAllByType('textarea').find(node => node.props['aria-label'] === 'Editable customer update draft');
    assert.match(draft.props.value, /PO-1001/);
    assert.match(draft.props.value, /PO-1002/);
    assert.match(draft.props.value, /follow-up delivery risk/);
    assert.ok(draft.props.rows >= rules.draftRows(draft.props.value), 'Draft box is tall enough to show the whole draft');
    assert.ok(rules.draftRows('x'.repeat(840)) >= 20 && rules.draftRows('') === 6 && rules.draftRows('x'.repeat(5000)) === 60);
    assert.doesNotMatch(draft.props.value, /\(date\)/, 'Expected dates read cleanly');
    assert.match(drawerText(), /not AI-generated/);
    const box = view.root.findAllByType('input').find(node => node.props['aria-label'] === 'I have reviewed this update');
    const copyButton = () => view.root.findAllByType('button').find(node => flat(node.props.children) === 'Copy update');
    const outlook = () => view.root.findAllByType('a').find(node => flat(node.props.children) === 'Open in Outlook ↗');
    assert.equal(copyButton().props.disabled, true, 'Copy waits for review');
    assert.equal(outlook().props.href, undefined, 'Outlook link waits for review');
    await renderer.act(async () => { box.props.onChange({}, { checked: true }); });
    assert.equal(copyButton().props.disabled, false);
    assert.ok(rules.emailFormLink('https://x/main.aspx?appid=a', 'id', '00007', 's', draft.props.value), 'The real WO 00007 draft fits in the email link');
  assert.match(outlook().props.href, /^mailto:\?subject=Update%20on%20WO%2000007&body=/);
    assert.equal(decodeURIComponent(outlook().props.href.split('&body=')[1]), draft.props.value);
    await renderer.act(async () => { draft.props.onChange({}, { value: draft.props.value + ' edited' }); });
    assert.equal(copyButton().props.disabled, true, 'Editing the text requires a new review');
    const link = view.root.findAllByType('a').find(node => flat(node.props.children) === 'Open in Field Service ↗');
    assert.match(link.props.href, /etn=msdyn_workorder&id=[0-9a-f-]{36}$/);
    assert.equal(link.props.className, 'linkFieldService');
    assert.equal(link.findAllByType('svg').length, 1, 'Open in Field Service shows the Field Service logo');

    await click(view.root.findAll(node => node.type === 'button' && node.props.role === 'tab').find(node => flat(node) === 'Recover'));
    assert.match(drawerText(), /Mike Smith/);
    assert.match(drawerText(), /Skills and territory only/);
    assert.match(drawerText(), /Nothing is moved/);

    await open('WO 00003');
    assert.match(drawerText(), /Skill needed Electrical/);
    assert.match(drawerText(), /Eligible technicians \d+ with the skill, in this territory — fewer than 3/, 'Warns when under 3 eligible');
    await open('WO 00009');
    assert.match(drawerText(), /Skill needed Fabric Repair/);
    await click(view.root.findAll(node => node.type === 'button' && node.props.role === 'tab').find(node => flat(node) === 'Recover'));
    assert.match(drawerText(), /Required skill: Fabric Repair/);
    assert.match(drawerText(), /Has Fabric Repair/);
    assert.doesNotMatch(drawerText(), /Skills unknown/);
    await open('WO 00003');
    assert.equal(byText('Draft customer update'), undefined, 'Draft is only offered for the showroom customer');
    await click(view.root.findAll(node => node.type === 'button' && node.props.role === 'tab').find(node => flat(node.props.children) === 'Recover'));
    assert.match(drawerText(), /Required skill: Electrical/);
    assert.match(drawerText(), /Missing Electrical/);
    assert.match(drawerText(), /No qualified replacement/);
    assert.doesNotMatch(drawerText(), /Potential match/);

    assert.equal(keyListeners.size, 1);
    await renderer.act(async () => { for (const listener of keyListeners) listener({ key: 'Escape' }); });
    assert.equal(view.root.findAllByType('aside').length, 0, 'Esc closes the drawer');
  }
  const uniqueQueries = [...new Map(queryCalls.filter(call => !call.query.filter).map(call => [JSON.stringify(call), call])).values()];
  fs.writeFileSync(path.join(__dirname, 'runtime-query-plan.json'), JSON.stringify(uniqueQueries, null, 2));
  await click(themeSwitch());
  assert.ok(shell.classes.has('decision-board-dark'));
  await renderer.act(async () => view.unmount());
  assert.equal(shell.classes.size + shell.styles.size, 0, 'Leaving the page removes the shell override');
  delete global.document;
});
}

test('dark mode helpers survive blocked storage and the AMOLED theme keeps text readable', () => {
  global.window = { localStorage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } } };
  assert.equal(rules.readStoredTheme(), false);
  assert.doesNotThrow(() => rules.storeTheme(true));
  assert.doesNotThrow(() => rules.applyShellDark(true), 'No document: nothing to darken');
  assert.match(rules.shellDarkCss, /html\.decision-board-dark \{ filter: invert\(1\) hue-rotate\(180deg\)/);
  const theme = rules.amoledTheme;
  assert.equal(theme.colorNeutralBackground1, '#000000');
  assert.equal(theme.colorNeutralBackground2, '#000000');
  const luminance = hex => hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
  const ratio = (a, b) => { const values = [luminance(a), luminance(b)].sort((x, y) => x - y); return (values[1] + 0.05) / (values[0] + 0.05); };
  for (const [background, foreground] of [
    ['colorNeutralBackground1', 'colorNeutralForeground1'], ['colorNeutralBackground1', 'colorNeutralForeground2'],
    ['colorNeutralBackground1Hover', 'colorNeutralForeground1'], ['colorNeutralBackground1Pressed', 'colorNeutralForeground1'],
    ['colorNeutralBackground3', 'colorNeutralForeground2'], ['colorBrandBackground2', 'colorBrandForeground2'],
    ['colorStatusWarningBackground1', 'colorStatusWarningForeground1'], ['colorStatusDangerBackground1', 'colorStatusDangerForeground1'],
    ['colorStatusSuccessBackground1', 'colorStatusSuccessForeground1'], ['colorBrandBackground', 'colorNeutralForegroundOnBrand'],
  ]) assert.ok(ratio(theme[background], theme[foreground]) >= 4.5, `${background}/${foreground} contrast in dark mode`);
  for (const stored of ['A4262C', 'EAA300', '0078D4', '69797E']) {
    const tinted = '#' + stored.match(/../g).map(channel => Math.round(parseInt(channel, 16) * 0x80 / 255).toString(16).padStart(2, '0')).join('');
    assert.ok(ratio(tinted, theme.colorNeutralForeground1) >= 4.5, `Priority colour ${stored} keeps readable text on black`);
  }
  assert.equal(rules.priorityPillStyle('#A4262C', true).backgroundColor, '#A4262C80');
  assert.equal(rules.priorityPillStyle('#A4262C').backgroundColor, '#A4262C4D');
});

test('page scrolls itself so long queues stay reachable inside the host', () => {
  const styles = source.slice(source.indexOf('function stylesForPage()'), source.indexOf('const useStyles'));
  const root = styles.slice(styles.indexOf('root: {'), styles.indexOf('masthead: {'));
  assert.match(root, /overflowY: 'auto'/);
  assert.match(root, /maxHeight: 'calc\(100vh - 48px\)'/);
  assert.match(root, /height: '100%'/);
});

test('Microsoft Fluent theme uses semantic colors and accessible action text', () => {
  const { webLightTheme: theme } = require('@fluentui/react-components');
  assert.match(source, /theme=\{dark \? amoledTheme : webLightTheme\}/);
  assert.match(source, /alt="Quisitive"/);
  assert.match(source, /quisitiveLogo = 'data:image\/png;base64,/);
  assert.match(source, /quisitiveLogoDark = 'data:image\/png;base64,/);
  assert.doesNotMatch(source, /convergence365\.com|convergenceTheme|#2b3990|#16c7d2|#7345bf|#07152d/);
  const styles = source.slice(source.indexOf('function stylesForPage()'), source.indexOf('const useStyles'));
  assert.doesNotMatch(styles, /#[0-9a-f]{3,8}\b/i, 'Use Fluent tokens throughout the page, not fixed brand colors');
  for (const token of ['colorBrandBackground', 'colorBrandBackgroundHover', 'colorBrandBackgroundPressed',
    'colorNeutralBackground1', 'colorNeutralBackground2', 'colorNeutralForeground1',
    'colorStatusWarningBackground1', 'colorStatusDangerBackground1', 'colorStrokeFocus2']) {
    assert.match(styles, new RegExp(`tokens\\.${token}\\b`));
    assert.ok(theme[token], `Missing Fluent theme token ${token}`);
  }
  const luminance = hex => {
    const values = hex.match(/[0-9a-f]{2}/gi).map(channel => parseInt(channel, 16) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
  };
  for (const [background, foreground] of [
    ['colorBrandBackground', 'colorNeutralForegroundOnBrand'],
    ['colorBrandBackgroundHover', 'colorNeutralForegroundOnBrand'],
    ['colorBrandBackgroundPressed', 'colorNeutralForegroundOnBrand'],
    ['colorNeutralBackground1', 'colorNeutralForeground1'],
    ['colorNeutralBackground2', 'colorNeutralForeground2'],
    ['colorBrandBackground2', 'colorBrandForeground2'],
    ['colorStatusWarningBackground1', 'colorStatusWarningForeground1'],
    ['colorStatusDangerBackground1', 'colorStatusDangerForeground1'],
    ['colorStatusSuccessBackground1', 'colorStatusSuccessForeground1'],
  ]) {
    const values = [luminance(theme[background]), luminance(theme[foreground])].sort((a, b) => a - b);
    assert.ok((values[1] + 0.05) / (values[0] + 0.05) >= 4.5, `${background}/${foreground} contrast`);
  }
  // Priority pills: the stored colour at 30% over white, with the default text colour.
  for (const stored of ['A4262C', 'EAA300', '0078D4', '69797E']) {
    const tinted = '#' + stored.match(/../g).map(channel => Math.round(255 - (255 - parseInt(channel, 16)) * 0.3).toString(16).padStart(2, '0')).join('');
    const values = [luminance(tinted), luminance(theme.colorNeutralForeground1)].sort((a, b) => a - b);
    assert.ok((values[1] + 0.05) / (values[0] + 0.05) >= 4.5, `Priority colour ${stored} keeps readable text`);
  }
  assert.deepEqual(rules.priorityPillStyle('zzz'), {}, 'An unreadable colour falls back to the neutral pill');
  assert.equal(rules.priorityPillStyle('#A4262C').backgroundColor, '#A4262C4D');
});

test('app shell theme packages the correct logo and accessible header states', () => {
  const deployment = JSON.parse(fs.readFileSync(path.join(__dirname, 'app-spec-minimal-ui.json'), 'utf8'));
  const themeResource = deployment.webResources.find(resource => resource.name === 'cr5c8_commandcenter_microsoftfluent.xml');
  const logo = deployment.webResources.find(resource => resource.name === 'cr5c8_commandcenter_microsoftlogo.png');
  assert.equal(themeResource.type, 'xml');
  assert.equal(logo.type, 'png');
  const xml = fs.readFileSync(path.join(__dirname, themeResource.contentPath), 'utf8');
  assert.match(xml, /logoWebResource="cr5c8_commandcenter_microsoftlogo\.png"/);
  assert.match(xml, /font="'Segoe UI', sans-serif"/);
  assert.doesNotMatch(xml, /<!DOCTYPE|<script|https?:/i);
  const png = Buffer.from(logo.contentBase64, 'base64');
  assert.deepEqual(png.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal(png.readUInt32BE(16), 156);
  assert.equal(png.readUInt32BE(20), 48);
  const header = Object.fromEntries([...xml.matchAll(/(\w+)="(#[0-9a-f]{6})"/gi)].map(match => [match[1], match[2]]));
  const luminance = hex => hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
  for (const state of ['', 'Hover', 'Pressed', 'Selected']) {
    const values = [luminance(header[`background${state}`]), luminance(header[`foreground${state}`])].sort((a, b) => a - b);
    assert.ok((values[1] + 0.05) / (values[0] + 0.05) >= 4.5, `Header ${state || 'rest'} contrast`);
  }
});

test('accessibility polish: skip link, live count, keyboard rows, reduced motion, forced colors, empty-state action', () => {
  assert.match(source, /Skip to work queue/);
  assert.match(source, /aria-live="polite"[^>]*>\{visibleRows\.length\} of \{queue\.length\} work orders shown/);
  assert.match(source, /ArrowDown/);
  assert.match(source, /ArrowUp/);
  assert.match(source, /tabIndex=\{0\} onClick=\{\(\) => openRow/);
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.match(source, /forced-colors: active/);
  assert.match(source, /Show all work orders/);
  assert.match(source, /not AI-generated\. Based on: appointment, parts, latest call and risks/);
});

test('mailto link is built for short drafts and skipped for long ones', () => {
  assert.equal(rules.mailtoLink('A b', 'x & y'), 'mailto:?subject=A%20b&body=x%20%26%20y');
  assert.equal(rules.mailtoLink('s', 'x'.repeat(rules.MAILTO_BODY_LIMIT + 1)), null);
});

test('email form link pre-fills subject, body and regarding work order, and is skipped when too long', () => {
  const base = 'https://org.crm.dynamics.com/main.aspx?appid=abc';
  const link = rules.emailFormLink(base, '923218e5-3e7d-4db6-9dfb-9fb599914f62', '00007', 'Update on WO 00007', 'Line 1\nLine 2');
  assert.ok(link.startsWith(base + '&pagetype=entityrecord&etn=email&extraqs='));
  const params = new URLSearchParams(decodeURIComponent(link.split('extraqs=')[1]));
  assert.equal(params.get('subject'), 'Update on WO 00007');
  assert.equal(params.get('description'), 'Line 1<br>Line 2');
  assert.equal(params.get('regardingobjectid'), '923218e5-3e7d-4db6-9dfb-9fb599914f62');
  assert.equal(params.get('regardingobjecttype'), 'msdyn_workorder');
  assert.equal(rules.emailFormLink(base, 'id', '1', 's', 'x'.repeat(8000)), null);
});

const wowSnapshot = () => {
  const dataset = rows => ({ rows, partial: false, error: null });
  const person = (id, name) => ({ bookableresourceid: id, name, statecode: 0, resourcetype: 2 });
  const skill = (resource, characteristic) => ({ statecode: 0, _resource_value: resource, _characteristic_value: characteristic });
  const link = (resource) => ({ statecode: 0, _msdyn_resource_value: resource, _msdyn_territory_value: 't1' });
  return {
    resources: dataset([person('r1', 'Mike Smith'), person('r2', 'Jamal Ahmed'), person('r3', 'Noah Tremblay'), person('r4', 'Sofia Petrov')]),
    resourceSkills: dataset([skill('r1', 'c1'), skill('r2', 'c1'), skill('r3', 'c1'), skill('r4', 'c2')]),
    characteristics: dataset([{ characteristicid: 'c1', name: 'Electrical', statecode: 0 }, { characteristicid: 'c2', name: 'Assembly', statecode: 0 }]),
    timeOff: dataset([]), resourceTerritories: dataset(['r1', 'r2', 'r3', 'r4'].map(link)),
  };
};
const wowOrder = (id, skillName) => ({ msdyn_workorderid: id, msdyn_name: id, cr5c8_requiredskill: skillName, _msdyn_serviceterritory_value: 't1' });

test('what-if outage removes one technician and reports jobs that lose cover', () => {
  const snapshot = wowSnapshot();
  const orders = [wowOrder('w1', 'Electrical'), wowOrder('w2', 'Assembly'), wowOrder('w3', 'Electrical')];
  const mike = rules.simulateOutage(orders, snapshot, 'r1');
  assert.equal(mike.eligibleFor, 2, 'Mike is eligible only for the two Electrical jobs');
  assert.equal(mike.thin, 2);
  assert.equal(mike.none, 0);
  assert.deepEqual(mike.rows.map(row => [row.id, row.before, row.after, row.level]), [['w1', 3, 2, 'thin'], ['w3', 3, 2, 'thin']]);
  assert.deepEqual(mike.rows[0].people, ['Jamal Ahmed', 'Noah Tremblay']);
  const sofia = rules.simulateOutage(orders, snapshot, 'r4');
  assert.deepEqual(sofia.rows.map(row => [row.id, row.after, row.level, row.people.length]), [['w2', 0, 'none', 0]]);
  assert.equal(sofia.none, 1);
  const nobody = rules.simulateOutage(orders, snapshot, 'r-missing');
  assert.equal(nobody.rows.length, 0);
});

test('cover map marks jobs without a recorded skill as unknown and never counts them as thin', () => {
  const map = rules.coverMap([wowOrder('w1', 'Electrical'), wowOrder('w9', '')], wowSnapshot(), '');
  assert.deepEqual([map.get('w1').known, map.get('w1').count], [true, 3]);
  assert.deepEqual([map.get('w9').known, map.get('w9').count], [false, 0]);
});

test('territory groups count jobs, urgent work and technicians and keep empty territories', () => {
  const rows = [
    { order: wowOrder('w1', 'Electrical'), priorityRank: 0, attention: ['Past due'] },
    { order: wowOrder('w2', 'Assembly'), priorityRank: 3, attention: [] },
    { order: { ...wowOrder('w3', 'Assembly'), _msdyn_serviceterritory_value: '' }, priorityRank: 2, attention: [] },
  ];
  const groups = rules.groupByTerritory(rows, [{ territoryid: 't1', name: 'Toronto Central' }, { territoryid: 't2', name: 'Toronto East' }],
    wowSnapshot().resourceTerritories.rows);
  assert.deepEqual(groups.map(group => [group.name, group.jobs, group.urgent, group.attention, group.technicians]),
    [['Toronto Central', 2, 1, 1, 4], ['No territory', 1, 0, 0, 0], ['Toronto East', 0, 0, 0, 0]]);
});

test('map dots merge same-address jobs, use the top priority colour and skip jobs without coordinates', () => {
  const job = (label, lat, lon, rank, color) => ({ order: { msdyn_latitude: lat, msdyn_longitude: lon }, label, priorityColor: color, priorityRank: rank });
  const result = rules.mapDots([
    job('1', 43.65, -79.40, 3, '69797E'), job('2', 43.65, -79.40, 0, 'A4262C'),
    job('3', 43.66, -79.33, 2, '0078D4'), job('4', undefined, undefined, 1, 'EAA300'),
  ], 600, 300);
  assert.equal(result.missing, 1);
  assert.equal(result.dots.length, 2);
  const merged = result.dots.find(dot => dot.count === 2);
  assert.equal(merged.color, 'A4262C');
  assert.deepEqual(merged.labels, ['WO 1', 'WO 2']);
  for (const dot of result.dots) assert.ok(dot.x >= 0 && dot.x <= 600 && dot.y >= 0 && dot.y <= 300, 'Dots stay inside the map');
  const single = rules.mapDots([job('1', 43.65, -79.40, 0, 'A4262C')], 600, 300);
  assert.deepEqual([single.dots[0].x, single.dots[0].y], [300, 150], 'A lone job is centred');
  assert.ok(result.zoom >= 1 && result.zoom <= 13, 'Zoom is a valid street-map level');
  assert.ok(result.tiles.length > 0, 'Street-map tiles are laid out behind the jobs');
  for (const tile of result.tiles) assert.match(tile.url, /^https:\/\/tile\.openstreetmap\.org\/\d+\/\d+\/\d+\.png$/);
  for (const dot of result.dots) {
    assert.ok(result.tiles.some(tile => dot.x >= tile.x && dot.x < tile.x + 256 && dot.y >= tile.y && dot.y < tile.y + 256), 'Every job sits on a map tile');
  }
});

test('customer timeline orders calls, parts and the promise, with undated parts last', () => {
  const events = rules.buildCustomerTimeline({
    calls: [{ subject: 'Opening Day Readiness Check', actualstart: '2026-10-07T18:04:47Z' }],
    parts: [
      { cr5c8_partordernumber: 'PO-1002', cr5c8_partname: 'Chairs', cr5c8_status: 500340001 },
      { cr5c8_partordernumber: 'PO-1001', cr5c8_partname: 'Frames', cr5c8_status: 500340000, cr5c8_expecteddate: '2026-10-28' },
    ],
    deadline: Date.parse('2026-10-29T20:00:00Z'),
  });
  assert.deepEqual(events.map(event => event.kind), ['call', 'parts', 'due', 'parts']);
  assert.equal(events[1].whenLabel, 'Oct 28');
  assert.match(events[1].title, /PO-1001 Frames/);
  assert.match(events[1].detail, /On Truck/);
  assert.equal(events[3].whenLabel, 'Date not recorded');
  assert.match(events[0].title, /Readiness Check/);
});

test('wow features are wired into the page', () => {
  for (const name of ['simulateOutage', 'coverMap', 'groupByTerritory', 'mapDots', 'buildCustomerTimeline']) assert.equal(typeof rules[name], 'function', name);
  assert.match(source, /queryTable\('territory'/);
  assert.match(source, /'msdyn_latitude', 'msdyn_longitude'/);
  assert.match(source, /aria-label="Customer timeline"/);
  assert.match(source, /Nothing is saved or changed/);
  assert.match(source, /QueueCacheV4/);
});

test('map dots, territory groups and customer ids still work when the page is translated to older JavaScript (ES5)', () => {
  const hadWindow = 'window' in globalThis;
  if (!hadWindow) globalThis.window = {};
  try {
    const out = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES5, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } });
    const legacy = new Module('legacy');
    legacy.paths = module.paths;
    const originalRequire = legacy.require.bind(legacy);
    legacy.require = name => name === '@fluentui/react-components'
      ? new Proxy({}, { get: (target, key) => key === 'tokens' ? new Proxy({}, { get: () => '#000' }) : (key === 'makeStyles' ? () => () => ({}) : () => null) })
      : originalRequire(name);
    legacy._compile(out.outputText, 'legacy.js');
    const dots = legacy.exports.mapDots([{ order: { msdyn_latitude: 43.65, msdyn_longitude: -79.4 }, label: '1', priorityColor: 'EAA300', priorityRank: 1 }], 600, 300);
    assert.equal(dots.dots.length, 1, 'Map draws a dot in ES5 output');
    const groups = legacy.exports.groupByTerritory([{ order: { _msdyn_serviceterritory_value: 't1' }, priorityRank: 1, attention: [] }], [{ territoryid: 't1', name: 'A' }], []);
    assert.equal(groups.length, 1, 'Territory card is built in ES5 output');
    const skills = legacy.exports.resolveRequiredSkills({ order: { msdyn_workorderid: 'w' }, requirements: [], characteristics: [{ characteristicid: 'c', name: 'Assembly' }],
      skills: [{ _msdyn_workorder_value: 'w', _msdyn_characteristic_value: 'c' }], source: 'test' });
    assert.deepEqual(skills.labels, ['Assembly'], 'Required skills survive ES5 output');
  } finally {
    if (!hadWindow) delete globalThis.window;
  }
});

test('map camera: pan and zoom keep pins on the right spots, Azure tiles are built with the key, OpenStreetMap is the fallback', () => {
  const job = (label, lat, lon) => ({ order: { msdyn_latitude: lat, msdyn_longitude: lon }, label, priorityColor: 'EAA300', priorityRank: 1 });
  const rows = [job('1', 43.65, -79.40), job('2', 43.66, -79.33)];
  const fit = rules.mapScene(rows, 600, 300, null, 'osm', '');
  assert.deepEqual(fit.view, fit.fit, 'Without a camera the map fits all jobs');
  const zoomed = rules.mapScene(rows, 600, 300, rules.zoomView(fit.view, 1), 'osm', '');
  assert.equal(zoomed.zoom, fit.zoom + 1);
  const gap = scene => Math.abs(scene.dots[0].x - scene.dots[1].x);
  assert.ok(Math.abs(gap(zoomed) - 2 * gap(fit)) < 1, 'One zoom level doubles the distance between pins');
  const panned = rules.mapScene(rows, 600, 300, rules.panView(fit.view, 100, 0), 'osm', '');
  assert.ok(Math.abs(panned.dots[0].x - (fit.dots[0].x - 100)) < 1, 'Moving the view right moves pins left by the same distance');
  assert.ok(Math.abs(panned.dots[0].y - fit.dots[0].y) < 1);
  assert.equal(rules.zoomView({ zoom: 17, lat: 0, lon: 0 }, 1).zoom, 17, 'Zoom stops at the maximum');
  assert.equal(rules.zoomView({ zoom: 1, lat: 0, lon: 0 }, -1).zoom, 1, 'Zoom stops at the minimum');
  for (const tile of panned.tiles) assert.match(tile.url, /^https:\/\/tile\.openstreetmap\.org\//);
  const azure = rules.mapScene(rows, 600, 300, null, 'azure', 'abc 123');
  assert.match(azure.tiles[0].url, /^https:\/\/atlas\.microsoft\.com\/map\/tile\?api-version=2024-04-01&tilesetId=microsoft\.base\.road&zoom=\d+&x=\d+&y=\d+&tileSize=256&subscription-key=abc%20123$/);
  assert.match(source, /AZURE_MAPS_KEY: string = '__AZURE_MAPS_KEY__'/, 'The repository copy holds only a placeholder, never a key');
});

test('fan out places one pin per job on a ring around the dot and keeps pins inside the map', () => {
  const pins = rules.fanOut({ x: 300, y: 150 }, 5, 600, 300);
  assert.equal(pins.length, 5);
  assert.ok(Math.abs(pins[0].x - 300) < 0.001 && pins[0].y < 150, 'The first pin sits straight above the dot');
  const radius = Math.hypot(pins[0].x - 300, pins[0].y - 150);
  for (const pin of pins) assert.ok(Math.abs(Math.hypot(pin.x - 300, pin.y - 150) - radius) < 0.001, 'Pins are evenly spaced on one ring');
  assert.ok(pins[1].x > 300, 'Pins go clockwise');
  for (const pin of rules.fanOut({ x: 5, y: 5 }, 8, 600, 300)) assert.ok(pin.x >= 14 && pin.x <= 586 && pin.y >= 14 && pin.y <= 286, 'Pins near an edge are kept on the map');
  const job = (id, lat, lon) => ({ order: { msdyn_workorderid: id, msdyn_latitude: lat, msdyn_longitude: lon }, label: id, priorityColor: 'EAA300', priorityRank: 1 });
  const scene = rules.mapScene([job('a', 43.65, -79.4), job('b', 43.65, -79.4), job('c', 43.7, -79.3)], 600, 300, null, 'osm', '');
  const crowded = scene.dots.find(dot => dot.count === 2);
  assert.deepEqual(crowded.ids.slice().sort(), ['a', 'b'], 'A dot knows which jobs it holds');
});
