import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { DataTable, GeneratedComponentProps } from './RuntimeTypes';
import {
    Button,
    FluentProvider,
    Spinner,
    Text,
    Textarea,
    makeStyles,
    tokens,
    webDarkTheme,
    webLightTheme,
} from '@fluentui/react-components';

const microsoftLogo = 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31';
const copilotPreviewUrl = 'https://copilotstudio.microsoft.com/environments/12b3b601-da77-e761-9695-14a56f767e1c/agents/f910a8b9-f974-4977-aae0-955647662aa0/preview';
const fieldServiceUrl = 'https://decisionboard.crm.dynamics.com/main.aspx?appid=3604f4a2-18bc-f111-aaad-000d3a5badcc';
const scheduleBoardUrl = `${fieldServiceUrl}&pagetype=entitylist&etn=msdyn_scheduleboardsetting`;
// Every work order should have at least this many technicians with the skill and territory.
const MIN_ELIGIBLE = 3;
// Microsoft Copilot brand gradient (blue, purple, pink, orange), used only for the Copilot button border.
const copilotGradient = 'linear-gradient(90deg, #109df2, #8c48ff 40%, #f2598a 70%, #ffb152)';
// Dynamics 365 Field Service icon palette (gold to orange), used only for the Field Service buttons' border.
const fieldServiceGradient = 'linear-gradient(90deg, #fdd340, #f9ae00 50%, #ea8200)';

const CopilotLogo = () => (
    <svg aria-hidden="true" focusable="false" width="18" height="17" viewBox="-1 15 513 481">
        <defs>
            <radialGradient id="cc-copilot-a" cx="987.21" cy="1216.02" fx="987.21" fy="1216.02" r="2" gradientTransform="translate(-402710.6509 -405348.4949) rotate(116.7194) scale(232.2644 -445.8898) skewX(-9.7245)" gradientUnits="userSpaceOnUse">
                <stop offset=".25" stopColor="#109df2" />
                <stop offset=".72" stopColor="#aad445" />
                <stop offset=".97" stopColor="#ffd400" />
            </radialGradient>
            <linearGradient id="cc-copilot-b" x1="175.87" y1="498.29" x2="173.86" y2="137.69" gradientTransform="translate(0 514) scale(1 -1)" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#3dcbff" />
                <stop offset=".25" stopColor="#0588f7" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="cc-copilot-c" cx="987.17" cy="1215.84" fx="987.17" fy="1215.84" r="2" gradientTransform="translate(-214974.3479 -373904.6811) rotate(116.0466) scale(242.0348 -294.2735) skewX(.4853)" gradientUnits="userSpaceOnUse">
                <stop offset=".07" stopColor="#8c48ff" />
                <stop offset=".5" stopColor="#f2598a" />
                <stop offset=".9" stopColor="#ffb152" />
            </radialGradient>
            <linearGradient id="cc-copilot-d" x1="337.55" y1="400.48" x2="337.35" y2="302.27" gradientTransform="translate(0 514) scale(1 -1)" gradientUnits="userSpaceOnUse">
                <stop offset=".06" stopColor="#f8adfa" />
                <stop offset=".71" stopColor="#a86edd" stopOpacity="0" />
            </linearGradient>
        </defs>
        <path fill="url(#cc-copilot-a)" d="M347.3,115.17l-5.16,20.63h-49.62c-36.77,0-68.82,25.03-77.74,60.7l-44.92,179.7h-89.69c-52.13,0-90.38-48.99-77.74-99.57L47.46,96.53C59.35,48.97,102.08,15.6,151.11,15.6h118.45c52.13,0,90.38,48.99,77.74,99.57Z" />
        <path fill="url(#cc-copilot-b)" d="M347.3,115.17l-5.16,20.63h-49.62c-36.77,0-68.82,25.03-77.74,60.7l-44.92,179.7h-89.69c-52.13,0-90.38-48.99-77.74-99.57L47.46,96.53C59.35,48.97,102.08,15.6,151.11,15.6h118.45c52.13,0,90.38,48.99,77.74,99.57Z" />
        <path fill="url(#cc-copilot-c)" d="M164.7,396.83l5.16-20.63h49.62c36.77,0,68.82-25.03,77.74-60.7l44.92-179.7h89.69c52.13,0,90.38,48.99,77.74,99.57l-45.02,180.1c-11.89,47.56-54.63,80.93-103.66,80.93h-118.45c-52.13,0-90.38-48.99-77.74-99.57Z" />
        <path fill="url(#cc-copilot-d)" d="M164.7,396.83l5.16-20.63h49.62c36.77,0,68.82-25.03,77.74-60.7l44.92-179.7h89.69c52.13,0,90.38,48.99,77.74,99.57l-45.02,180.1c-11.89,47.56-54.63,80.93-103.66,80.93h-118.45c-52.13,0-90.38-48.99-77.74-99.57Z" />
    </svg>
);

// Dynamics 365 Field Service app icon (the icon the Field Service app itself uses), without its drop-shadow filters.
const FieldServiceLogo = () => (
    <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 4 96 94">
        <defs>
            <linearGradient id="cc-fs-a" x1="0" y1="6" x2="85.9417" y2="104.403" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFED80" />
                <stop offset="1" stopColor="#FCD680" />
            </linearGradient>
            <linearGradient id="cc-fs-b" x1="8.42133" y1="-1.09243" x2="110.556" y2="51.3249" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F5B240" />
                <stop offset="0.553929" stopColor="#EA8200" />
            </linearGradient>
            <linearGradient id="cc-fs-c" x1="10" y1="4" x2="108.546" y2="54.5261" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDD340" />
                <stop offset="1" stopColor="#F9AE00" />
            </linearGradient>
            <linearGradient id="cc-fs-d" x1="30" y1="30" x2="64.7177" y2="67.1968" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFED80" />
                <stop offset="1" stopColor="#FCD680" />
            </linearGradient>
            <mask id="cc-fs-m" maskUnits="userSpaceOnUse" x="0" y="6" width="96" height="90" style={{ maskType: 'alpha' }}>
                <path fillRule="evenodd" clipRule="evenodd" fill="url(#cc-fs-a)" d="M21.2259 8.07925C21.9277 6.79719 23.2729 6 24.7345 6H69.9076C71.3345 6 72.6533 6.76005 73.3686 7.99462L95.3436 45.9201C96.051 47.1409 96.0629 48.644 95.3749 49.8759L77.6104 81.6848C76.1545 84.2916 72.4593 84.4423 70.7961 81.9626L65.67 74.32L51.2296 94.0806C49.6317 96.2672 46.3683 96.2672 44.7704 94.0806L30.2519 74.2131L25.0521 81.9583C23.3869 84.4387 19.6892 84.2846 18.2361 81.6743L0.505011 49.8216C-0.163444 48.6208 -0.168606 47.1609 0.491337 45.9554L21.2259 8.07925Z" />
            </mask>
        </defs>
        <g mask="url(#cc-fs-m)">
            <path fill="url(#cc-fs-b)" d="M21.2259 8.07925C21.9277 6.79719 23.2729 6 24.7345 6H69.9076C71.3345 6 72.6533 6.76005 73.3686 7.99462L95.3436 45.9201C96.051 47.1409 96.0628 48.644 95.3749 49.8759L77.6104 81.6848C76.1545 84.2916 72.4593 84.4423 70.7961 81.9626L51.2537 52.8265C49.6695 50.4647 46.1959 50.4639 44.6107 52.8251L25.0521 81.9583C23.3869 84.4387 19.6892 84.2846 18.2361 81.6743L0.505011 49.8216C-0.163444 48.6208 -0.168606 47.1609 0.491337 45.9554L21.2259 8.07925Z" />
            <path fill="url(#cc-fs-c)" d="M25.9519 28.659C37.7096 15.5091 58.2904 15.5091 70.0481 28.659C79.3506 39.0632 80.114 54.5545 71.8794 65.8229L51.2296 94.0806C49.6317 96.2672 46.3683 96.2672 44.7704 94.0806L24.1206 65.8229C15.886 54.5545 16.6494 39.0632 25.9519 28.659Z" />
            <circle cx="48" cy="48" r="18" fill="url(#cc-fs-d)" />
        </g>
    </svg>
);

// Priority pills use the colour stored on each Field Service priority (msdyn_prioritycolor), tinted the way the Field Service grid does.
// On the black AMOLED surface the tint is stronger so the colour stays recognisable.
export function priorityPillStyle(color: string, dark = false): { backgroundColor?: string; color?: string } {
    const hex = color.trim().replace(/^#/, '');
    if (!/^[0-9a-f]{6}$/i.test(hex)) return {};
    return { backgroundColor: `#${hex}${dark ? '80' : '4D'}`, color: tokens.colorNeutralForeground1 };
}

// AMOLED dark theme: Fluent's dark theme with true-black surfaces.
export const amoledTheme = {
    ...webDarkTheme,
    colorNeutralBackground1: '#000000',
    colorNeutralBackground1Hover: '#141414',
    colorNeutralBackground1Pressed: '#1f1f1f',
    colorNeutralBackground2: '#000000',
    colorNeutralBackground3: '#121212',
    colorNeutralStroke1: '#3d3d3d',
    colorNeutralStroke2: '#262626',
    colorNeutralForeground2: '#c8c8c8',
};

const THEME_KEY = 'decisionBoardTheme';
const SHELL_STYLE_ID = 'decision-board-dark-shell';
const DARK_CLASS = 'decision-board-dark';
const ROOT_ATTRIBUTE = 'data-decision-board-root';

export function readStoredTheme(): boolean {
    try { return window.localStorage.getItem(THEME_KEY) === 'dark'; } catch { return false; }
}
export function storeTheme(dark: boolean): void {
    try {
        if (dark) window.localStorage.setItem(THEME_KEY, 'dark'); else window.localStorage.removeItem(THEME_KEY);
    } catch { /* storage may be blocked; the switch still works for this session */ }
}

// The whole Dynamics shell is darkened by inverting the document (white becomes black) and inverting the page's own root back,
// so the page renders exactly its own AMOLED theme. It needs no knowledge of the shell's markup; removing the style tag and
// class restores the default look completely.
export const shellDarkCss = [
    `html.${DARK_CLASS} { filter: invert(1) hue-rotate(180deg); background: #fff; }`,
    `html.${DARK_CLASS} [${ROOT_ATTRIBUTE}] { filter: invert(1) hue-rotate(180deg); }`,
    `html.${DARK_CLASS} img:not([${ROOT_ATTRIBUTE}] img) { filter: invert(1) hue-rotate(180deg); }`,
    `html.${DARK_CLASS} video:not([${ROOT_ATTRIBUTE}] video) { filter: invert(1) hue-rotate(180deg); }`,
].join('\n');

export function applyShellDark(dark: boolean): void {
    if (typeof document === 'undefined') return;
    const existing = document.getElementById(SHELL_STYLE_ID);
    if (!dark) {
        if (existing) existing.remove();
        document.documentElement.classList.remove(DARK_CLASS);
        return;
    }
    if (!existing) {
        const style = document.createElement('style');
        style.id = SHELL_STYLE_ID;
        style.textContent = shellDarkCss;
        document.head.appendChild(style);
    }
    document.documentElement.classList.add(DARK_CLASS);
}

// Rows needed to show the whole draft in the side panel (about 36 characters per line), so no text is hidden behind a scrollbar.
export function draftRows(body: string): number {
    const lines = body.split('\n').reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / 36)), 0);
    return Math.min(60, Math.max(6, lines + 1));
}

type SkillState = { status: 'loading' } | { status: 'ready'; skills: RequiredSkills };

export type QueueSortKey = 'wo' | 'customer' | 'priority' | 'due' | 'status';
export type SortDirection = 'asc' | 'desc';
type DrawerTab = 'status' | 'recover';
type KpiFilter = 'all' | 'high' | 'attention';
type AccountRow = { accountid?: string; name?: string; statecode?: number };
type WorkOrderRow = {
    msdyn_workorderid?: string; msdyn_name?: string; msdyn_autonumbering?: string;
    msdyn_systemstatus?: number; statecode?: number; _msdyn_serviceaccount_value?: string;
    _msdyn_serviceterritory_value?: string; msdyn_datewindowstart?: unknown; msdyn_datewindowend?: unknown;
    msdyn_timewindowstart?: unknown; msdyn_timewindowend?: unknown; msdyn_timefrompromised?: unknown;
    msdyn_timetopromised?: unknown; msdyn_totalestimatedduration?: number;
    _msdyn_priority_value?: string; msdyn_workordersummary?: string; cr5c8_requiredskill?: string;
};
type PriorityRow = { msdyn_priorityid?: string; msdyn_name?: string; msdyn_prioritycolor?: string; statecode?: number };
type BookingRow = {
    bookableresourcebookingid?: string; statecode?: number; _bookingstatus_value?: string;
    _msdyn_workorder_value?: string; _resource_value?: string; starttime?: unknown; endtime?: unknown;
};
type BookingStatusRow = {
    bookingstatusid?: string; status?: number; msdyn_fieldservicestatus?: number; name?: string; statecode?: number;
};
type RequirementRow = {
    msdyn_resourcerequirementid?: string; statecode?: number; _msdyn_workorder_value?: string;
    _msdyn_territory_value?: string;
};
type PartOrderRow = {
    cr5c8_partsorderid?: string; statecode?: number; cr5c8_partname?: string;
    cr5c8_partordernumber?: string; cr5c8_quantity?: number; cr5c8_status?: number;
    cr5c8_expecteddate?: unknown; _cr5c8_account_value?: string;
};
type ResourceRow = {
    bookableresourceid?: string; name?: string; statecode?: number; resourcetype?: number;
    _contactid_value?: string; _userid_value?: string;
};
type RequirementSkillRow = {
    msdyn_requirementcharacteristicid?: string; statecode?: number; msdyn_name?: string;
    _msdyn_workorder_value?: string; _msdyn_resourcerequirement_value?: string;
    _msdyn_characteristic_value?: string; _msdyn_ratingvalue_value?: string;
};
type ResourceSkillRow = {
    bookableresourcecharacteristicid?: string; statecode?: number; name?: string; _resource_value?: string;
    _characteristic_value?: string; _ratingvalue_value?: string; msdyn_expirationdate?: unknown;
};
type CharacteristicRow = { characteristicid?: string; name?: string; statecode?: number };
type TimeOffRow = {
    msdyn_timeoffrequestid?: string; statecode?: number; statuscode?: number;
    _msdyn_resource_value?: string; _msdyn_approvedby_value?: string;
    msdyn_starttime?: unknown; msdyn_endtime?: unknown;
};
type ResourceTerritoryRow = {
    msdyn_resourceterritoryid?: string; statecode?: number; _msdyn_resource_value?: string;
    _msdyn_territory_value?: string;
};
type ContactRow = {
    contactid?: string; fullname?: string; statecode?: number; _accountid_value?: string;
    _parentcustomerid_value?: string;
};
type PhoneCallRow = {
    activityid?: string; subject?: string; description?: string; statecode?: number;
    scheduledstart?: unknown; actualstart?: unknown; actualend?: unknown;
    createdon?: unknown;
    _regardingobjectid_value?: string;
};
type Dataset<T> = { rows: T[]; partial: boolean; error: string | null };
type DashboardData = {
    accounts: Dataset<AccountRow>;
    workOrders: Dataset<WorkOrderRow>;
    bookings: Dataset<BookingRow>;
    bookingStatuses: Dataset<BookingStatusRow>;
    requirements: Dataset<RequirementRow>;
    partsOrders: Dataset<PartOrderRow>;
    resources: Dataset<ResourceRow>;
    requirementSkills: Dataset<RequirementSkillRow>;
    resourceSkills: Dataset<ResourceSkillRow>;
    characteristics: Dataset<CharacteristicRow>;
    timeOff: Dataset<TimeOffRow>;
    resourceTerritories: Dataset<ResourceTerritoryRow>;
    contacts: Dataset<ContactRow>;
    phoneCalls: Dataset<PhoneCallRow>;
    priorities: Dataset<PriorityRow>;
    loadedAt: string;
};
export type CandidateEvidence = {
    requirementsKnown: boolean;
    requiredSkills: string[];
    resourceSkillsKnown: boolean;
    resourceSkills: string[];
    proficiencyRequired: boolean;
    proficiencyComparable: boolean;
    territoryRequired: boolean;
    territoryKnown: boolean;
    territoryMatch: boolean;
    bookingsKnown: boolean;
    bookingConflict: boolean;
    timeOffKnown: boolean;
    timeOffConflict: boolean;
    activeResource: boolean;
};
export type SortableQueueRow = {
    label: string; customer: string; priorityRank: number; deadline: number | null;
    attention: string[]; position: number;
};
export type CoverageSnapshot = {
    resources: Dataset<ResourceRow>;
    resourceSkills: Dataset<ResourceSkillRow>;
    characteristics: Dataset<CharacteristicRow>;
    timeOff: Dataset<TimeOffRow>;
    resourceTerritories: Dataset<ResourceTerritoryRow>;
};
export type CoverageCandidate = {
    resource: ResourceRow;
    skillMatch: 'yes' | 'no' | 'unknown';
    missingSkills: string[];
    classification: 'excluded' | 'unknown' | 'potential';
    reasons: string[];
};

const DELIVERED_STATUS = 500340003;
const WO_COMPLETE = 690970003;
const WO_POSTED = 690970004;
const WO_CANCELED = 690970005;
const BOOKING_CANCELED = 3;
const BOOKING_COMPLETED_STATUS = 690970004;
const BOOKING_CANCELED_STATUS = 690970005;
const PAGE_CACHE = '__ppCommandCenterQueueCacheV3';
const PAGE_INFLIGHT = '__ppCommandCenterQueueInflightV3';
const windowStore = window as unknown as Record<string, unknown>;

function toMillis(value: unknown): number | null {
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value.getTime();
    if (typeof value !== 'string' && typeof value !== 'number') return null;
    const utcInput = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) ? `${value}:00Z` : value;
    const parsed = new Date(utcInput);
    return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
}

function asString(value: unknown): string {
    if (typeof value === 'string') return value;
    if (value instanceof String) return value.valueOf();
    if (value && typeof value === 'object') {
        try {
            const json = JSON.stringify(value);
            if (typeof json === 'string' && json.startsWith('"')) {
                const parsed: unknown = JSON.parse(json);
                if (typeof parsed === 'string') return parsed;
            }
        } catch { /* fall through to String() */ }
        const converted = String(value);
        if (converted && converted !== '[object Object]') return converted;
    }
    return '';
}

function typeOf(value: unknown): string {
    if (value === null) return 'null';
    if (typeof value !== 'object') return typeof value;
    return (value as { constructor?: { name?: string } }).constructor?.name ?? 'object';
}

function text(value: unknown, fallback = ''): string {
    const converted = asString(value);
    return typeof value === 'string' || converted ? converted : fallback;
}

function numberOrNull(value: unknown): number | null {
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function lookupId(value: unknown): string {
    const raw = asString(value);
    if (!raw && value && typeof value === 'object') {
        const record = value as Record<string, unknown>;
        for (const key of ['id', 'Id', 'ID', 'guid', 'value', 'Value', 'entityId']) {
            const candidate = lookupId(record[key]);
            if (candidate) return candidate;
        }
        return '';
    }
    if (!raw) return '';
    const match = raw.match(/\(([^)]+)\)$/);
    return (match?.[1] ?? raw).replace(/[{}]/g, '').toLowerCase();
}

function lookupFrom(row: object, base: string): string {
    const record = row as Record<string, unknown>;
    for (const key of [`_${base}_value`, base, `_${base}`]) {
        const found = lookupId(record[key]);
        if (found) return found;
    }
    return '';
}

function isActive(row: { statecode?: number }): boolean {
    return row.statecode === 0;
}

function isActiveOrUnstated(row: { statecode?: number }): boolean {
    return row.statecode === undefined || row.statecode === null || row.statecode === 0;
}

function easternDateTime(value: unknown): string {
    const time = toMillis(value);
    if (time === null) return 'Time unknown';
    return `${new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', month: 'short', day: 'numeric', year: 'numeric',
        hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
    }).format(new Date(time))} (Eastern)`;
}

function dueLabel(value: number | null): string {
    if (value === null) return 'No due time';
    return new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
    }).format(new Date(value));
}

function dateOnly(value: unknown): string {
    if (typeof value === 'string') {
        const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (match) return `${match[2]}/${match[3]}/${match[1]} (date)`;
    }
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
        return `${String(value.getUTCMonth() + 1).padStart(2, '0')}/${String(value.getUTCDate()).padStart(2, '0')}/${value.getUTCFullYear()} (date)`;
    }
    return 'Date unknown';
}

function statusLabel(status: number | undefined): string {
    if (status === 500340000) return 'On Truck · in transit';
    if (status === 500340001) return 'At Warehouse';
    if (status === 500340002) return 'Backordered';
    if (status === DELIVERED_STATUS) return 'Delivered';
    return 'Status unknown';
}

function workOrderLabel(row: WorkOrderRow): string {
    return text(row.msdyn_name, text(row.msdyn_autonumbering, 'Work order'));
}

function isProtectedWorkOrder(row: WorkOrderRow): boolean {
    const identifier = `${workOrderLabel(row)} ${text(row.msdyn_autonumbering)}`;
    return /(?:^|\D)00007(?:\D|$)/.test(identifier);
}

function isClosedWorkOrder(row: WorkOrderRow): boolean {
    return row.msdyn_systemstatus === WO_COMPLETE || row.msdyn_systemstatus === WO_POSTED || row.msdyn_systemstatus === WO_CANCELED;
}

function bookingIsCanceled(row: BookingRow, statuses: Map<string, BookingStatusRow>): boolean {
    if (row.statecode === 1) return true;
    const status = statuses.get(lookupId(row._bookingstatus_value));
    return status?.status === BOOKING_CANCELED
        || status?.msdyn_fieldservicestatus === BOOKING_CANCELED_STATUS
        || status?.msdyn_fieldservicestatus === BOOKING_COMPLETED_STATUS;
}

function bookingStatusKnown(row: BookingRow, statuses: Map<string, BookingStatusRow>): boolean {
    const status = statuses.get(lookupId(row._bookingstatus_value));
    return status?.status === 2 && [690970000, 690970001, 690970002, 690970003].includes(status.msdyn_fieldservicestatus ?? -1);
}

function bookingStatusMapped(row: BookingRow, statuses: Map<string, BookingStatusRow>): boolean {
    const status = statuses.get(lookupId(row._bookingstatus_value));
    return (status?.status === 1 || status?.status === 2)
        && [690970000, 690970001, 690970002, 690970003, 690970004, 690970005].includes(status?.msdyn_fieldservicestatus ?? -1);
}

function bookingIntervalValid(row: BookingRow): boolean {
    const interval = validatePromiseWindow(row.starttime as string, row.endtime as string);
    return interval.state === 'valid' && interval.startMs !== null && interval.endMs !== null && interval.startMs < interval.endMs;
}

function isActiveTimeOff(row: TimeOffRow): boolean {
    return row.statecode === 0 && row.statuscode === 1;
}

function workOrderPromiseWindow(row: WorkOrderRow): { start: unknown; end: unknown; state: 'valid' | 'partial' | 'invalid' } {
    const candidates = [
        [row.msdyn_timefrompromised, row.msdyn_timetopromised],
        [row.msdyn_timewindowstart, row.msdyn_timewindowend],
        [row.msdyn_datewindowstart, row.msdyn_datewindowend],
    ];
    for (const [start, end] of candidates) {
        if (start !== undefined && start !== null && end !== undefined && end !== null) {
            return { start, end, state: validatePromiseWindow(start as string, end as string).state };
        }
    }
    return { start: undefined, end: undefined, state: 'partial' };
}

export function rankUnscheduled(
    orders: WorkOrderRow[], bookings: BookingRow[], statuses: BookingStatusRow[], priorities: PriorityRow[],
) {
    const statusMap = new Map(statuses.filter(isActive).map(row => [lookupId(row.bookingstatusid), row]));
    const priorityMap = new Map(priorities.filter(isActive).map(row => [lookupId(row.msdyn_priorityid), row]));
    const ranks: Record<string, number> = { emergency: 0, high: 1, medium: 2, low: 3 };
    return orders.filter(row => isActive(row) && !isClosedWorkOrder(row)).flatMap(order => {
        const linked = bookings.filter(row => lookupId(row._msdyn_workorder_value) === lookupId(order.msdyn_workorderid)
            && !bookingIsCanceled(row, statusMap));
        if (linked.some(row => bookingStatusKnown(row, statusMap) && bookingIntervalValid(row))) return [];
        const priorityRow = priorityMap.get(lookupId(order._msdyn_priority_value));
        const priority = text(priorityRow?.msdyn_name, 'Unknown');
        const priorityColor = text(priorityRow?.msdyn_prioritycolor);
        const deadline = toMillis(order.msdyn_timetopromised ?? order.msdyn_timewindowend ?? order.msdyn_datewindowend);
        const uncertain = linked.some(row => !bookingStatusMapped(row, statusMap) || !bookingIntervalValid(row));
        return [{ order, priority, priorityColor, rank: ranks[priority.toLowerCase()] ?? 4, deadline,
            schedulingEvidence: uncertain ? 'Booking evidence incomplete; verify before treating as unscheduled.'
                : linked.length ? 'Only proposed bookings recorded; no committed appointment.' : 'No active appointment recorded.' }];
    }).sort((a, b) => a.rank - b.rank
        || (a.deadline ?? Number.MAX_SAFE_INTEGER) - (b.deadline ?? Number.MAX_SAFE_INTEGER)
        || workOrderLabel(a.order).localeCompare(workOrderLabel(b.order)));
}

export function attentionReasons(input: { deadline: number | null; now: number; parts: PartOrderRow[] }): string[] {
    const reasons: string[] = [];
    if (input.parts.some(part => isActive(part) && part.cr5c8_status !== DELIVERED_STATUS)) reasons.push('Parts pending');
    if (input.deadline !== null && input.deadline < input.now) reasons.push('Past due');
    return reasons;
}

export function sortQueueRows<T extends SortableQueueRow>(rows: readonly T[], key: QueueSortKey, direction: SortDirection): T[] {
    const sign = direction === 'asc' ? 1 : -1;
    const compare = (a: T, b: T): number => {
        if (key === 'due') {
            if (a.deadline === null || b.deadline === null) {
                if (a.deadline === b.deadline) return a.position - b.position;
                return a.deadline === null ? 1 : -1;
            }
            return (a.deadline - b.deadline) * sign || a.position - b.position;
        }
        const value = key === 'wo' ? a.label.localeCompare(b.label, undefined, { numeric: true })
            : key === 'customer' ? a.customer.localeCompare(b.customer)
                : key === 'priority' ? a.priorityRank - b.priorityRank
                    : Number(a.attention.length === 0) - Number(b.attention.length === 0);
        return value * sign || a.position - b.position;
    };
    return [...rows].sort(compare);
}

export function buildCustomerStatus(input: {
    customerId: string; customerName: string; orders: WorkOrderRow[]; bookings: BookingRow[];
    statuses: BookingStatusRow[]; resources: ResourceRow[]; parts: PartOrderRow[];
    contacts: ContactRow[]; calls: PhoneCallRow[]; incomplete: boolean;
}): { body: string; sources: string[] } {
    const sources = [`account:${input.customerId}`];
    const statusMap = new Map(input.statuses.filter(isActive).map(row => [lookupId(row.bookingstatusid), row]));
    const orders = input.orders.filter(row => isActive(row) && lookupId(row._msdyn_serviceaccount_value) === input.customerId);
    const showroom = orders.find(isProtectedWorkOrder);
    const appointment: string[] = [];
    let heading = `Customer update: ${input.customerName}`;
    if (showroom) {
        sources.push(`msdyn_workorder:${lookupId(showroom.msdyn_workorderid)}`);
        heading += `\nWO ${workOrderLabel(showroom)} — ${text(showroom.msdyn_workordersummary, 'description unavailable')}`;
        const appointments = input.bookings.filter(row => lookupId(row._msdyn_workorder_value) === lookupId(showroom.msdyn_workorderid)
            && !bookingIsCanceled(row, statusMap) && bookingStatusKnown(row, statusMap) && bookingIntervalValid(row))
            .sort((a, b) => (toMillis(a.starttime) ?? 0) - (toMillis(b.starttime) ?? 0));
        if (!appointments.length) appointment.push('No confirmed showroom appointment could be established from the loaded records.');
        appointments.forEach(booking => {
            const resource = input.resources.find(row => lookupId(row.bookableresourceid) === lookupId(booking._resource_value));
            appointment.push(`${text(resource?.name, 'Resource unknown')} is booked ${easternDateTime(booking.starttime)} to ${easternDateTime(booking.endtime)}.`);
            sources.push(`bookableresourcebooking:${lookupId(booking.bookableresourcebookingid)}`);
            if (resource) sources.push(`bookableresource:${lookupId(resource.bookableresourceid)}`);
        });
    } else appointment.push('WO 00007 showroom-installation evidence was not found for this customer.');
    const parts = input.parts.filter(row => isActive(row) && lookupId(row._cr5c8_account_value) === input.customerId)
        .sort((a, b) => text(a.cr5c8_partordernumber).localeCompare(text(b.cr5c8_partordernumber)));
    const partLines = parts.map(part => {
        sources.push(`cr5c8_partsorder:${lookupId(part.cr5c8_partsorderid)}`);
        return `${text(part.cr5c8_partordernumber, 'Parts order')}: ${numberOrNull(part.cr5c8_quantity) ?? 'quantity unknown'} × ${text(part.cr5c8_partname, 'part name unknown')} — ${statusLabel(part.cr5c8_status)}, expected ${part.cr5c8_expecteddate ? dateOnly(part.cr5c8_expecteddate).replace(/ \(date\)$/, '') : 'date unknown'}`;
    });
    if (!parts.length) partLines.push('No customer parts-order evidence was found.');
    const contacts = input.contacts.filter(row => isActive(row)
        && (lookupId(row._parentcustomerid_value) === input.customerId || lookupId(row._accountid_value) === input.customerId));
    const rebecca = contacts.find(row => text(row.fullname).toLowerCase() === 'rebecca lee');
    if (rebecca) sources.push(`contact:${lookupId(rebecca.contactid)}`);
    const relatedIds = new Set([input.customerId, ...contacts.map(row => lookupId(row.contactid)), ...orders.map(row => lookupId(row.msdyn_workorderid))]);
    const callTime = (row: PhoneCallRow) => toMillis(row.actualstart) ?? toMillis(row.actualend) ?? toMillis(row.scheduledstart) ?? toMillis(row.createdon);
    const calls = input.calls.filter(row => (row.statecode === 0 || row.statecode === 1)
        && relatedIds.has(lookupId(row._regardingobjectid_value))
        && /readiness|opening/i.test(`${text(row.subject)} ${text(row.description)}`));
    calls.sort((a, b) => (callTime(b) ?? -Infinity) - (callTime(a) ?? -Infinity));
    const call = calls[0];
    const callLines: string[] = [];
    if (call) {
        const recordCreatedOnly = call.createdon && !call.actualstart && !call.actualend && !call.scheduledstart;
        callLines.push(`"${text(call.subject)}" — ${callTime(call) === null ? 'timing unknown' : easternDateTime(callTime(call))}${recordCreatedOnly ? ' (record-created time; call time not recorded)' : ''}`);
        const note = text(call.description, 'no note recorded').slice(0, 240).trim().replace(/[.\s]+$/, '');
        callLines.push(`${note}.`);
        sources.push(`phonecall:${lookupId(call.activityid)}`);
        if (calls.some(row => callTime(row) === null)) callLines.push('Some related calls have no usable date; latest-call order is uncertain.');
    } else callLines.push('No related opening/readiness phone call was found.');
    const risks: string[] = [];
    if (parts.some(row => row.cr5c8_status !== DELIVERED_STATUS)) {
        risks.push('Potential follow-up delivery risk: not all customer parts are recorded Delivered. Confirm shipment timing and whether a separate delivery is needed.');
        risks.push('Account-level parts evidence does not establish a work-order dependency.');
    }
    if (input.incomplete) risks.push('Source data is incomplete; this summary may omit relevant records.');
    risks.push('Arrival is not guaranteed and showroom readiness is not confirmed.');
    const section = (title: string, lines: string[]) => `${title}\n${lines.map(line => `• ${line}`).join('\n')}`;
    const body = [heading,
        section('Appointment', appointment),
        section('Parts', partLines),
        section('Latest readiness call', callLines),
        section('Risks', risks),
        section('Next step', ['Bharath reviews and communicates.'])].join('\n\n');
    return { body, sources: [...new Set(sources)] };
}

export function intervalsOverlap(
    startA: string | number | Date | null | undefined,
    endA: string | number | Date | null | undefined,
    startB: string | number | Date | null | undefined,
    endB: string | number | Date | null | undefined,
): boolean {
    const a0 = toMillis(startA);
    const a1 = toMillis(endA);
    const b0 = toMillis(startB);
    const b1 = toMillis(endB);
    return a0 !== null && a1 !== null && b0 !== null && b1 !== null && a0 < b1 && b0 < a1;
}

export function validatePromiseWindow(
    start: string | number | Date | null | undefined,
    end: string | number | Date | null | undefined,
): { state: 'valid' | 'partial' | 'invalid'; startMs: number | null; endMs: number | null } {
    const startMs = toMillis(start);
    const endMs = toMillis(end);
    if (startMs === null || endMs === null) return { state: 'partial', startMs, endMs };
    if (startMs > endMs) return { state: 'invalid', startMs, endMs };
    return { state: 'valid', startMs, endMs };
}

export function classifyCandidate(input: CandidateEvidence): { classification: 'excluded' | 'unknown' | 'potential'; reasons: string[] } {
    const reasons: string[] = [];
    if (!input.activeResource) return { classification: 'excluded', reasons: ['Resource is inactive or is not a Contact/User resource.'] };
    if (input.requirementsKnown && input.resourceSkillsKnown && input.requiredSkills.some((skill) => !input.resourceSkills.includes(skill))) {
        return { classification: 'excluded', reasons: ['One or more required characteristics are not evidenced for this resource.'] };
    }
    if (input.bookingsKnown && input.bookingConflict) return { classification: 'excluded', reasons: ['An existing noncancelled booking overlaps the preview interval.'] };
    if (input.timeOffKnown && input.timeOffConflict) return { classification: 'excluded', reasons: ['A time-off request with recorded approval overlaps the preview interval.'] };
    if (!input.requirementsKnown) reasons.push('Required skill evidence could not be fully read.');
    else if (input.requiredSkills.length === 0) reasons.push('No work-order skill requirement evidence is available.');
    if (!input.resourceSkillsKnown) reasons.push('Resource characteristic evidence could not be fully read.');
    if (input.proficiencyRequired && !input.proficiencyComparable) reasons.push('Minimum proficiency cannot be compared from the available rating evidence.');
    if (input.territoryRequired && !input.territoryKnown) reasons.push('Territory membership evidence is incomplete.');
    else if (input.territoryRequired && !input.territoryMatch) return { classification: 'excluded', reasons: ['Resource is not linked to the required service territory.'] };
    if (!input.bookingsKnown) reasons.push('Existing booking evidence is incomplete.');
    if (!input.timeOffKnown) reasons.push('Time-off approval/processing evidence is not exposed; availability is unknown.');
    else if (input.timeOffConflict) reasons.push('An active time-off request overlaps; approval state is unknown, so availability is not confirmed.');
    if (reasons.length > 0) return { classification: 'unknown', reasons };
    return { classification: 'potential', reasons: ['Evidence checks passed for skills, territory and known booking overlap only; validate in Schedule Assistant.'] };
}

const FORMATTED_VALUE = '@OData.Community.Display.V1.FormattedValue';

function skillKey(row: object, base: string, names: Map<string, string>, plainName = ''): { key: string; label: string } {
    const record = row as Record<string, unknown>;
    const id = lookupFrom(row, base);
    const formatted = (text(record[`_${base}_value${FORMATTED_VALUE}`]) || text(record[`${base}${FORMATTED_VALUE}`])).trim();
    const label = plainName.trim() || names.get(id) || formatted;
    return { key: (label || id).toLowerCase(), label: label || (id ? 'unnamed characteristic' : '') };
}

export type RequiredSkills = {
    keys: string[]; labels: string[]; ratingRequired: boolean; territoryId: string;
    requirementRows: number; skillRows: number; sample: string; source: string; known: boolean; error: string;
};

// A server-filtered row whose link cannot be read is trusted; one whose link is readable must match.
const belongsTo = (reference: string, expected: string) => !reference || reference === expected;

export function resolveRequiredSkills(input: {
    order: WorkOrderRow; requirements: RequirementRow[]; skills: RequirementSkillRow[];
    characteristics: CharacteristicRow[]; source: string; known?: boolean; error?: string; trustUnreadable?: boolean;
}): RequiredSkills {
    const workOrderId = lookupId(input.order.msdyn_workorderid);
    const trust = input.trustUnreadable ?? false;
    const reqs = input.requirements.filter(row => isActiveOrUnstated(row) && (trust ? belongsTo(lookupFrom(row, 'msdyn_workorder'), workOrderId) : lookupFrom(row, 'msdyn_workorder') === workOrderId));
    const reqIds = reqs.map(row => lookupId(row.msdyn_resourcerequirementid)).filter(Boolean);
    const skills = input.skills.filter(row => {
        if (!isActiveOrUnstated(row)) return false;
        const orderRef = lookupFrom(row, 'msdyn_workorder');
        const requirementRef = lookupFrom(row, 'msdyn_resourcerequirement');
        return orderRef === workOrderId || (!!requirementRef && reqIds.includes(requirementRef)) || (trust && !orderRef && !requirementRef);
    });
    const names = new Map(input.characteristics.filter(isActiveOrUnstated).map(row => [lookupId(row.characteristicid), text(row.name)] as const));
    const unique = new Map(skills.map(row => skillKey(row, 'msdyn_characteristic', names, text(row.msdyn_name))).filter(skill => skill.key).map(skill => [skill.key, skill.label] as const));
    const first = skills[0] as Record<string, unknown> | undefined;
    const sample = first
        ? `value=${JSON.stringify(first._msdyn_characteristic_value) ?? 'missing'} (${typeOf(first._msdyn_characteristic_value)}); msdyn_name=${JSON.stringify(first.msdyn_name) ?? 'missing'} (${typeOf(first.msdyn_name)})`
        : '';
    return {
        keys: [...unique.keys()], labels: [...unique.values()],
        ratingRequired: skills.some(row => !!lookupFrom(row, 'msdyn_ratingvalue')),
        territoryId: lookupId(reqs.find(row => !!lookupFrom(row, 'msdyn_territory'))?._msdyn_territory_value),
        requirementRows: reqs.length, skillRows: skills.length, sample,
        source: input.source, known: input.known ?? true, error: input.error ?? '',
    };
}

// The work order carries its required skill(s) as plain text; this is the primary source.
export function requiredSkillsFromField(order: WorkOrderRow): RequiredSkills | null {
    const labels: Array<[string, string]> = [];
    for (const part of text(order.cr5c8_requiredskill).split(/[,;]/)) {
        const label = part.trim();
        if (label && !labels.some(([key]) => key === label.toLowerCase())) labels.push([label.toLowerCase(), label]);
    }
    if (labels.length === 0) return null;
    return {
        keys: labels.map(([key]) => key), labels: labels.map(([, label]) => label), ratingRequired: false, territoryId: '',
        requirementRows: 0, skillRows: labels.length, sample: '', source: 'work order field', known: true, error: '',
    };
}

export function requiredSkillsFor(order: WorkOrderRow, snapshot: Pick<DashboardData, 'requirements' | 'requirementSkills' | 'characteristics'>): RequiredSkills {
    const failed = snapshot.requirements.error || snapshot.requirementSkills.error || '';
    return resolveRequiredSkills({
        order, requirements: snapshot.requirements.rows, skills: snapshot.requirementSkills.rows,
        characteristics: snapshot.characteristics.rows, source: 'loaded data',
        known: !failed && !snapshot.requirements.partial && !snapshot.requirementSkills.partial, error: failed,
    });
}

// Reads the work order's own resource requirement, then that requirement's skills, on the server.
export async function fetchRequiredSkills(
    dataApi: GeneratedComponentProps['dataApi'], order: WorkOrderRow, characteristics: CharacteristicRow[],
): Promise<RequiredSkills> {
    const workOrderId = lookupId(order.msdyn_workorderid);
    const requirements = await readRows<RequirementRow>(dataApi.queryTable('msdyn_resourcerequirement', {
        select: ['msdyn_resourcerequirementid', 'statecode', '_msdyn_workorder_value', '_msdyn_territory_value'],
        filter: `_msdyn_workorder_value eq ${workOrderId}`, pageSize: 50,
    }));
    const mine = requirements.rows.filter(row => isActiveOrUnstated(row) && belongsTo(lookupFrom(row, 'msdyn_workorder'), workOrderId));
    const filters = mine.length > 0
        ? mine.map(row => `_msdyn_resourcerequirement_value eq ${lookupId(row.msdyn_resourcerequirementid)}`)
        : [`_msdyn_workorder_value eq ${workOrderId}`];
    const sets = await Promise.all(filters.map(filter => readRows<RequirementSkillRow>(dataApi.queryTable('msdyn_requirementcharacteristic', {
        select: ['msdyn_requirementcharacteristicid', 'msdyn_name', 'statecode', '_msdyn_workorder_value', '_msdyn_resourcerequirement_value', '_msdyn_characteristic_value', '_msdyn_ratingvalue_value'],
        filter, pageSize: 50,
    }))));
    const error = requirements.error || sets.find(set => set.error)?.error || '';
    return resolveRequiredSkills({
        order, requirements: requirements.rows, skills: sets.flatMap(set => set.rows), characteristics,
        source: 'requirement query', known: !error && !requirements.partial && !sets.some(set => set.partial), error, trustUnreadable: true,
    });
}

export function coverageFor(input: { order: WorkOrderRow; absentResourceId: string; snapshot: CoverageSnapshot; required: RequiredSkills }): {
    requiredSkillLabels: string[]; candidates: CoverageCandidate[];
} {
    const { order, snapshot, required } = input;
    const requiredSkills = required.keys;
    const names = new Map(snapshot.characteristics.rows.filter(isActiveOrUnstated).map(row => [lookupId(row.characteristicid), text(row.name)] as const));
    const labelFor = (key: string) => required.labels[required.keys.indexOf(key)] ?? 'unnamed characteristic';
    const territoryId = lookupId(order._msdyn_serviceterritory_value) || required.territoryId;
    const promise = workOrderPromiseWindow(order);
    const window = validatePromiseWindow(promise.start as string, promise.end as string);
    const requirementsKnown = required.known;
    const resourceSkillsKnown = !snapshot.resourceSkills.error && !snapshot.resourceSkills.partial;
    const territoryKnown = !!territoryId && !snapshot.resourceTerritories.error && !snapshot.resourceTerritories.partial;
    const candidates = snapshot.resources.rows
        .filter(row => isActive(row) && (row.resourcetype === 2 || row.resourcetype === 3)
            && lookupId(row.bookableresourceid) !== input.absentResourceId)
        .map((resource): CoverageCandidate => {
            const resourceId = lookupId(resource.bookableresourceid);
            const skillIds = snapshot.resourceSkills.rows.filter(row => isActiveOrUnstated(row) && lookupFrom(row, 'resource') === resourceId
                && !(toMillis(row.msdyn_expirationdate) !== null && (toMillis(row.msdyn_expirationdate) as number) < Date.now()))
                .map(row => skillKey(row, 'characteristic', names, text(row.name)).key).filter(Boolean);
            const missing = requiredSkills.filter(skill => !skillIds.includes(skill)).map(labelFor);
            const proficiencyRequired = required.ratingRequired;
            const territoryLinks = snapshot.resourceTerritories.rows.filter(row => isActiveOrUnstated(row) && lookupId(row._msdyn_resource_value) === resourceId);
            const timeOff = snapshot.timeOff.rows.filter(row => isActiveTimeOff(row) && lookupId(row._msdyn_resource_value) === resourceId
                && (window.state === 'valid' && intervalsOverlap(row.msdyn_starttime as string, row.msdyn_endtime as string, window.startMs, window.endMs)));
            const timeOffUnknown = timeOff.some(row => !row._msdyn_approvedby_value);
            const verdict = classifyCandidate({
                requirementsKnown, requiredSkills, resourceSkillsKnown, resourceSkills: skillIds,
                proficiencyRequired, proficiencyComparable: !proficiencyRequired,
                territoryRequired: true, territoryKnown,
                territoryMatch: !territoryId || territoryLinks.some(row => lookupId(row._msdyn_territory_value) === territoryId),
                bookingsKnown: true, bookingConflict: false,
                timeOffKnown: !snapshot.timeOff.error && !snapshot.timeOff.partial && !timeOffUnknown,
                timeOffConflict: timeOff.some(row => !!row._msdyn_approvedby_value),
                activeResource: true,
            });
            const skillMatch = !requirementsKnown || requiredSkills.length === 0 ? 'unknown' : missing.length ? 'no' : 'yes';
            return { resource, skillMatch, missingSkills: missing, classification: verdict.classification, reasons: verdict.reasons };
        })
        .sort((a, b) => text(a.resource.name).localeCompare(text(b.resource.name)));
    return { requiredSkillLabels: requiredSkills.map(labelFor), candidates };
}

async function readRows<T>(request: Promise<DataTable<T>>): Promise<Dataset<T>> {
    try {
        let page = await request;
        const rows = [...page.rows];
        let partial = false;
        while (page.hasMoreRows) {
            if (typeof page.loadMoreRows !== 'function') {
                partial = true;
                break;
            }
            page = await page.loadMoreRows();
            rows.push(...page.rows);
        }
        return { rows, partial, error: null };
    } catch (error) {
        return { rows: [], partial: false, error: error instanceof Error ? error.message : 'Read failed.' };
    }
}

async function fetchDashboard(dataApi: GeneratedComponentProps['dataApi']): Promise<DashboardData> {
    const [
        accounts, workOrders, bookings, bookingStatuses, requirements, partsOrders, resources,
        requirementSkills, resourceSkills, characteristics, timeOff, resourceTerritories,
        contacts, phoneCalls, priorities,
    ] = await Promise.all([
        readRows<AccountRow>(dataApi.queryTable('account', { select: ['accountid', 'name', 'statecode'], pageSize: 100 })),
        readRows<WorkOrderRow>(dataApi.queryTable('msdyn_workorder', { select: ['msdyn_workorderid', 'msdyn_name', 'msdyn_autonumbering', 'msdyn_systemstatus', 'statecode', '_msdyn_priority_value', 'msdyn_workordersummary', 'cr5c8_requiredskill', '_msdyn_serviceaccount_value', '_msdyn_serviceterritory_value', 'msdyn_datewindowstart', 'msdyn_datewindowend', 'msdyn_timewindowstart', 'msdyn_timewindowend', 'msdyn_timefrompromised', 'msdyn_timetopromised', 'msdyn_totalestimatedduration'], pageSize: 100 })),
        readRows<BookingRow>(dataApi.queryTable('bookableresourcebooking', { select: ['bookableresourcebookingid', 'statecode', '_bookingstatus_value', '_msdyn_workorder_value', '_resource_value', 'starttime', 'endtime'], pageSize: 100 })),
        readRows<BookingStatusRow>(dataApi.queryTable('bookingstatus', { select: ['bookingstatusid', 'name', 'status', 'msdyn_fieldservicestatus', 'statecode'], pageSize: 100 })),
        readRows<RequirementRow>(dataApi.queryTable('msdyn_resourcerequirement', { select: ['msdyn_resourcerequirementid', 'statecode', '_msdyn_workorder_value', '_msdyn_territory_value'], pageSize: 100 })),
        readRows<PartOrderRow>(dataApi.queryTable('cr5c8_partsorder', { select: ['cr5c8_partsorderid', 'cr5c8_partname', 'cr5c8_partordernumber', 'cr5c8_quantity', 'cr5c8_status', 'cr5c8_expecteddate', '_cr5c8_account_value', 'statecode'], pageSize: 100 })),
        readRows<ResourceRow>(dataApi.queryTable('bookableresource', { select: ['bookableresourceid', 'name', 'statecode', 'resourcetype', '_contactid_value', '_userid_value'], pageSize: 100 })),
        readRows<RequirementSkillRow>(dataApi.queryTable('msdyn_requirementcharacteristic', {         select: ['msdyn_requirementcharacteristicid', 'msdyn_name', 'statecode', '_msdyn_workorder_value', '_msdyn_resourcerequirement_value', '_msdyn_characteristic_value', '_msdyn_ratingvalue_value'], pageSize: 100 })),
                readRows<ResourceSkillRow>(dataApi.queryTable('bookableresourcecharacteristic', { select: ['bookableresourcecharacteristicid', 'name', 'statecode', '_resource_value', '_characteristic_value', '_ratingvalue_value', 'msdyn_expirationdate'], pageSize: 100 })),
        readRows<CharacteristicRow>(dataApi.queryTable('characteristic', { select: ['characteristicid', 'name', 'statecode'], pageSize: 100 })),
        readRows<TimeOffRow>(dataApi.queryTable('msdyn_timeoffrequest', { select: ['msdyn_timeoffrequestid', 'statecode', 'statuscode', '_msdyn_resource_value', '_msdyn_approvedby_value', 'msdyn_starttime', 'msdyn_endtime'], pageSize: 100 })),
        readRows<ResourceTerritoryRow>(dataApi.queryTable('msdyn_resourceterritory', { select: ['msdyn_resourceterritoryid', 'statecode', '_msdyn_resource_value', '_msdyn_territory_value'], pageSize: 100 })),
        readRows<ContactRow>(dataApi.queryTable('contact', { select: ['contactid', 'fullname', 'statecode', '_accountid_value', '_parentcustomerid_value'], pageSize: 100 })),
        readRows<PhoneCallRow>(dataApi.queryTable('phonecall', { select: ['activityid', 'subject', 'description', 'statecode', 'scheduledstart', 'actualstart', 'actualend', 'createdon', '_regardingobjectid_value'], pageSize: 100 })),
        readRows<PriorityRow>(dataApi.queryTable('msdyn_priority', { select: ['msdyn_priorityid', 'msdyn_name', 'msdyn_prioritycolor', 'statecode'], pageSize: 100 })),
    ]);
    return {
        accounts, workOrders, bookings, bookingStatuses, requirements, partsOrders, resources,
        requirementSkills, resourceSkills, characteristics, timeOff, resourceTerritories,
        contacts, phoneCalls, priorities, loadedAt: new Date().toISOString(),
    };
}

function summarizeDashboard(value: DashboardData | null): { errors: string[]; partial: string[] } {
    if (!value) return { errors: [], partial: [] };
    const errors: string[] = [];
    const partial: string[] = [];
    (Object.entries(value) as Array<[string, unknown]>).forEach(([key, entry]) => {
        if (!entry || typeof entry !== 'object' || !('rows' in entry)) return;
        const dataset = entry as Dataset<unknown>;
        if (dataset.error) errors.push(`${key}: ${dataset.error}`);
        if (dataset.partial) partial.push(key);
    });
    return { errors, partial };
}

function stylesForPage() {
    return makeStyles({
        root: {
            display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalM,
            width: '100%', boxSizing: 'border-box', minHeight: '100%',
            height: '100%', maxHeight: 'calc(100vh - 48px)', overflowY: 'auto', overflowX: 'hidden',
            backgroundColor: tokens.colorNeutralBackground2, color: tokens.colorNeutralForeground1,
            fontFamily: tokens.fontFamilyBase,
        },
        masthead: {
            display: 'flex', alignItems: 'center', gap: tokens.spacingHorizontalM, flexWrap: 'wrap',
            padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
            backgroundColor: tokens.colorNeutralBackground1, borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        },
        brand: { display: 'flex', alignItems: 'center', gap: tokens.spacingHorizontalM, minWidth: 0 },
        logo: { width: '96px', maxWidth: '100%', height: 'auto', display: 'block' },
        divider: { color: tokens.colorNeutralStroke1 },
        heading: { margin: 0, color: tokens.colorNeutralForeground1 },
        spacer: { flexGrow: 1 },
        linkButton: {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: tokens.colorNeutralBackground1, color: tokens.colorNeutralForeground1,
            border: `1px solid ${tokens.colorNeutralStroke1}`, padding: '5px 12px',
            borderRadius: tokens.borderRadiusMedium, textDecorationLine: 'none', fontWeight: 600,
            ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover },
            ':active': { backgroundColor: tokens.colorNeutralBackground1Pressed },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        linkPrimary: {
            backgroundColor: tokens.colorBrandBackground, color: tokens.colorNeutralForegroundOnBrand,
            border: `1px solid ${tokens.colorBrandBackground}`,
            ':hover': { backgroundColor: tokens.colorBrandBackgroundHover },
            ':active': { backgroundColor: tokens.colorBrandBackgroundPressed },
        },
        themeSwitch: {
            display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', font: 'inherit',
            backgroundColor: tokens.colorNeutralBackground1, color: tokens.colorNeutralForeground1,
            border: `1px solid ${tokens.colorNeutralStroke1}`, padding: '5px 12px',
            borderRadius: tokens.borderRadiusMedium, fontWeight: 600,
            ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover },
            ':active': { backgroundColor: tokens.colorNeutralBackground1Pressed },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        switchTrack: {
            position: 'relative', display: 'inline-block', width: '2rem', height: '1rem', flexShrink: 0,
            borderRadius: tokens.borderRadiusCircular, border: `1px solid ${tokens.colorNeutralStroke1}`,
            backgroundColor: tokens.colorNeutralBackground3,
        },
        switchThumb: {
            position: 'absolute', top: '1px', left: '1px', width: '0.7rem', height: '0.7rem',
            borderRadius: tokens.borderRadiusCircular,
            transitionProperty: 'transform', transitionDuration: '0.15s',
        },
        switchThumbOff: { backgroundColor: tokens.colorNeutralForeground2 },
        switchThumbOn: { transform: 'translateX(1rem)', backgroundColor: tokens.colorBrandBackground },
        linkFieldService: {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            color: tokens.colorNeutralForeground1, padding: '4px 11px', fontWeight: 600,
            borderRadius: tokens.borderRadiusMedium, textDecorationLine: 'none',
            border: '2px solid transparent',
            backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1}, ${tokens.colorNeutralBackground1}), ${fieldServiceGradient}`,
            backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box',
            ':hover': {
                backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1Hover}, ${tokens.colorNeutralBackground1Hover}), ${fieldServiceGradient}`,
            },
            ':active': {
                backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1Pressed}, ${tokens.colorNeutralBackground1Pressed}), ${fieldServiceGradient}`,
            },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        linkCopilot: {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            color: tokens.colorNeutralForeground1, padding: '4px 11px', fontWeight: 600,
            borderRadius: tokens.borderRadiusMedium, textDecorationLine: 'none',
            border: '2px solid transparent',
            backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1}, ${tokens.colorNeutralBackground1}), ${copilotGradient}`,
            backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box',
            ':hover': {
                backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1Hover}, ${tokens.colorNeutralBackground1Hover}), ${copilotGradient}`,
            },
            ':active': {
                backgroundImage: `linear-gradient(${tokens.colorNeutralBackground1Pressed}, ${tokens.colorNeutralBackground1Pressed}), ${copilotGradient}`,
            },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        body: {
            display: 'flex', alignItems: 'flex-start', gap: tokens.spacingHorizontalL,
            padding: `0 ${tokens.spacingHorizontalL} ${tokens.spacingVerticalL}`,
            '@media (max-width: 960px)': { flexDirection: 'column' },
        },
        main: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalM, flexGrow: 1, minWidth: 0, width: '100%' },
        kpis: { display: 'flex', gap: tokens.spacingHorizontalM, flexWrap: 'wrap' },
        kpi: {
            flexGrow: 1, flexBasis: '10rem', textAlign: 'left', cursor: 'pointer',
            backgroundColor: tokens.colorNeutralBackground1, color: tokens.colorNeutralForeground1,
            border: `1px solid ${tokens.colorNeutralStroke2}`, borderRadius: tokens.borderRadiusLarge,
            padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`, fontFamily: 'inherit',
            ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        kpiActive: {
            backgroundColor: tokens.colorBrandBackground2, border: `1px solid ${tokens.colorBrandStroke1}`,
            ':hover': { backgroundColor: tokens.colorBrandBackground2Hover },
        },
        kpiValue: { display: 'block', fontSize: '1.6rem', lineHeight: 1.1, fontWeight: 700 },
        kpiLabel: { display: 'block', fontWeight: 600 },
        small: { color: tokens.colorNeutralForeground2, fontSize: '0.8rem', overflowWrap: 'anywhere' },
        sectionHeading: { display: 'flex', alignItems: 'baseline', gap: tokens.spacingHorizontalS, flexWrap: 'wrap' },
        card: {
            backgroundColor: tokens.colorNeutralBackground1, border: `1px solid ${tokens.colorNeutralStroke2}`,
            borderRadius: tokens.borderRadiusLarge, overflowX: 'auto',
        },
        table: { borderCollapse: 'collapse', width: '100%', minWidth: '40rem' },
        th: {
            textAlign: 'left', padding: 0, fontSize: '0.8rem', fontWeight: 600, color: tokens.colorNeutralForeground2,
            borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        },
        thStatic: { padding: '8px 12px' },
        sortButton: {
            display: 'inline-flex', alignItems: 'center', gap: '4px', width: '100%', padding: '8px 12px',
            backgroundColor: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
            font: 'inherit', color: 'inherit',
            ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover, color: tokens.colorNeutralForeground1 },
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '-2px' },
        },
        sortActive: { color: tokens.colorBrandForeground1 },
        tr: {
            cursor: 'pointer',
            ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover },
        },
        trSelected: {
            backgroundColor: tokens.colorBrandBackground2,
            boxShadow: `inset 3px 0 0 ${tokens.colorBrandStroke1}`,
            ':hover': { backgroundColor: tokens.colorBrandBackground2Hover },
        },
        td: { padding: '10px 12px', borderBottom: `1px solid ${tokens.colorNeutralStroke2}`, verticalAlign: 'middle' },
        rank: { color: tokens.colorNeutralForeground2, width: '2rem' },
        woButton: {
            display: 'block', padding: 0, backgroundColor: 'transparent', border: 'none', cursor: 'pointer',
            textAlign: 'left', font: 'inherit', color: tokens.colorNeutralForeground1, fontWeight: 600,
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        pill: {
            display: 'inline-flex', alignItems: 'center', borderRadius: tokens.borderRadiusCircular,
            padding: '1px 8px', fontWeight: 600, fontSize: '0.78rem', whiteSpace: 'nowrap',
            backgroundColor: tokens.colorNeutralBackground3, color: tokens.colorNeutralForeground2,
        },
        pillHigh: { backgroundColor: tokens.colorStatusDangerBackground1, color: tokens.colorStatusDangerForeground1 },
        pillMedium: { backgroundColor: tokens.colorStatusWarningBackground1, color: tokens.colorStatusWarningForeground1 },
        pillOk: { backgroundColor: tokens.colorStatusSuccessBackground1, color: tokens.colorStatusSuccessForeground1 },
        flag: { color: tokens.colorStatusWarningForeground1, fontSize: '0.8rem' },
        drawer: {
            display: 'flex', flexDirection: 'column', flexShrink: 0, width: '26rem', maxWidth: '100%',
            position: 'sticky', top: '12px', maxHeight: 'calc(100vh - 72px)',
            backgroundColor: tokens.colorNeutralBackground1, border: `1px solid ${tokens.colorNeutralStroke2}`,
            borderRadius: tokens.borderRadiusLarge, boxShadow: tokens.shadow8,
            '@media (max-width: 960px)': { position: 'static', width: '100%', maxHeight: 'none' },
        },
        drawerHead: {
            display: 'flex', gap: tokens.spacingHorizontalM, alignItems: 'flex-start',
            padding: tokens.spacingHorizontalL, borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        },
        drawerTitle: { margin: 0, fontSize: '1rem', lineHeight: 1.3 },
        close: {
            marginLeft: 'auto', backgroundColor: 'transparent', border: 'none', cursor: 'pointer',
            fontSize: '1.1rem', color: tokens.colorNeutralForeground2, padding: '2px 6px',
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        tabs: {
            display: 'flex', gap: tokens.spacingHorizontalL, padding: `0 ${tokens.spacingHorizontalL}`,
            borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        },
        tab: {
            padding: '10px 2px', backgroundColor: 'transparent', cursor: 'pointer', font: 'inherit',
            color: tokens.colorNeutralForeground2, border: 'none',
            borderBottom: '2px solid transparent',
            ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
        },
        tabOn: {
            color: tokens.colorNeutralForeground1, fontWeight: 600,
            borderBottom: `2px solid ${tokens.colorBrandStroke1}`,
        },
        drawerBody: { padding: tokens.spacingHorizontalL, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalM },
        facts: {
            display: 'grid', gridTemplateColumns: '7rem 1fr', gap: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`, margin: 0,
        },
        factLabel: { color: tokens.colorNeutralForeground2 },
        factValue: { margin: 0 },
        callout: { padding: '10px 12px', borderRadius: tokens.borderRadiusMedium, fontSize: '0.85rem' },
        calloutWarn: { backgroundColor: tokens.colorStatusWarningBackground1, color: tokens.colorStatusWarningForeground1 },
        calloutOk: { backgroundColor: tokens.colorStatusSuccessBackground1, color: tokens.colorStatusSuccessForeground1 },
        drawerFoot: { padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`, borderTop: `1px solid ${tokens.colorNeutralStroke2}` },
        select: {
            font: 'inherit', padding: '5px 8px', borderRadius: tokens.borderRadiusMedium,
            border: `1px solid ${tokens.colorNeutralStroke1}`, backgroundColor: tokens.colorNeutralBackground1,
            color: tokens.colorNeutralForeground1, maxWidth: '100%',
        },
        candidate: {
            display: 'flex', alignItems: 'center', gap: tokens.spacingHorizontalS, flexWrap: 'wrap',
            padding: `${tokens.spacingVerticalS} 0`, borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        },
        candidateName: { flexGrow: 1, fontWeight: 600 },
        textArea: { width: '100%', fontFamily: 'inherit' },
        textAreaInner: { maxHeight: 'none', minHeight: '9rem', overflowY: 'auto' },
        error: {
            padding: tokens.spacingHorizontalM, borderRadius: tokens.borderRadiusMedium,
            backgroundColor: tokens.colorStatusDangerBackground1, color: tokens.colorStatusDangerForeground1,
        },
        warning: {
            padding: tokens.spacingHorizontalM, borderRadius: tokens.borderRadiusMedium,
            backgroundColor: tokens.colorStatusWarningBackground1, color: tokens.colorStatusWarningForeground1,
        },
        notice: {
            padding: tokens.spacingHorizontalM, borderRadius: tokens.borderRadiusMedium,
            backgroundColor: tokens.colorBrandBackground2, color: tokens.colorBrandForeground2,
        },
        empty: {
            textAlign: 'center', padding: tokens.spacingVerticalXXL, color: tokens.colorNeutralForeground2,
        },
        footer: { color: tokens.colorNeutralForeground2, fontSize: '0.8rem' },
    });
}

const useStyles = stylesForPage();

const SORT_COLUMNS: ReadonlyArray<{ key: QueueSortKey; label: string }> = [
    { key: 'wo', label: 'Work order' },
    { key: 'customer', label: 'Customer' },
    { key: 'priority', label: 'Priority' },
    { key: 'due', label: 'Due (ET)' },
    { key: 'status', label: 'Status' },
];

const GeneratedComponent = (props: GeneratedComponentProps) => {
    const { dataApi, pageInput } = props;
    void pageInput;
    const styles = useStyles();
    const dataReady = !!dataApi;
    const [reloadKey, setReloadKey] = useState(0);
    const [data, setData] = useState<{ value: DashboardData | null; loading: boolean; errors: string[]; partial: string[] }>(() => {
        const cached = (windowStore[PAGE_CACHE] as DashboardData | undefined) ?? null;
        return { value: cached, loading: !cached, ...summarizeDashboard(cached) };
    });
    const [filter, setFilter] = useState<KpiFilter>('all');
    const [sort, setSort] = useState<{ key: QueueSortKey; direction: SortDirection } | null>(null);
    const [selectedId, setSelectedId] = useState('');
    const [drawerTab, setDrawerTab] = useState<DrawerTab>('status');
    const [absentId, setAbsentId] = useState('');
    const [draft, setDraft] = useState<{ workOrderId: string; body: string } | null>(null);
    const [dark, setDark] = useState<boolean>(() => readStoredTheme());
    const [skillInfo, setSkillInfo] = useState<Record<string, SkillState>>({});

    useEffect(() => {
        if (!dataReady) return;
        let cancelled = false;
        const cached = windowStore[PAGE_CACHE] as DashboardData | undefined;
        if (reloadKey === 0 && cached) {
            if (data.value !== cached) setData({ value: cached, loading: false, ...summarizeDashboard(cached) });
            return;
        }
        if (reloadKey === 0 && !cached) {
            setData((previous) => ({ ...previous, loading: true }));
        }
        let pending = windowStore[PAGE_INFLIGHT] as Promise<DashboardData> | undefined;
        if (!pending) {
            pending = fetchDashboard(dataApi).then((result) => {
                windowStore[PAGE_CACHE] = result;
                return result;
            }).finally(() => {
                if (windowStore[PAGE_INFLIGHT] === pending) delete windowStore[PAGE_INFLIGHT];
            });
            windowStore[PAGE_INFLIGHT] = pending;
        }
        pending.then((result) => {
            if (cancelled) return;
            setData({ value: result, loading: false, ...summarizeDashboard(result) });
        }).catch((error: unknown) => {
            if (!cancelled) setData({
                value: null, loading: false,
                errors: [error instanceof Error ? error.message : 'Unable to load command-center data.'],
                partial: [],
            });
        });
        return () => { cancelled = true; };
        // dataApi is intentionally excluded; the host creates a new object per render.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataReady, reloadKey]);

    const snapshot = data.value;
    const accountNames = useMemo(() => new Map((snapshot?.accounts.rows ?? []).filter(isActive)
        .map((account) => [lookupId(account.accountid), text(account.name, 'Unnamed customer')] as const)), [snapshot]);
    const queue = useMemo(() => {
        if (!snapshot) return [];
        const workOrders = snapshot.workOrders.rows.filter(isActive);
        const bookings = snapshot.bookings.rows.filter((row) => row.statecode === 0);
        const now = Date.now();
        return rankUnscheduled(workOrders, bookings, snapshot.bookingStatuses.rows, snapshot.priorities.rows).map((entry, index) => {
            const customerId = lookupId(entry.order._msdyn_serviceaccount_value);
            const parts = snapshot.partsOrders.rows.filter((part) => lookupId(part._cr5c8_account_value) === customerId);
            return {
                id: lookupId(entry.order.msdyn_workorderid),
                order: entry.order,
                label: workOrderLabel(entry.order),
                summary: text(entry.order.msdyn_workordersummary, 'No description'),
                customerId,
                customer: accountNames.get(customerId) ?? 'Customer unknown',
                priority: entry.priority,
                priorityColor: entry.priorityColor,
                priorityRank: entry.rank,
                deadline: entry.deadline,
                schedulingEvidence: entry.schedulingEvidence,
                attention: attentionReasons({ deadline: entry.deadline, now, parts }),
                position: index,
            };
        });
    }, [snapshot, accountNames]);

    const counts = useMemo(() => ({
        all: queue.length,
        high: queue.filter((row) => row.priorityRank <= 1).length,
        attention: queue.filter((row) => row.attention.length > 0).length,
    }), [queue]);
    const visibleRows = useMemo(() => {
        const filtered = queue.filter((row) => filter === 'all' || (filter === 'high' ? row.priorityRank <= 1 : row.attention.length > 0));
        return sort ? sortQueueRows(filtered, sort.key, sort.direction) : filtered;
    }, [queue, filter, sort]);
    const selected = useMemo(() => queue.find((row) => row.id === selectedId) ?? null, [queue, selectedId]);
    const requiredState = selected ? skillInfo[selected.id] : undefined;

    useEffect(() => {
        if (!selected || !snapshot || !dataApi || skillInfo[selected.id]) return;
        const id = selected.id;
        const direct = requiredSkillsFromField(selected.order);
        if (direct) {
            setSkillInfo((previous) => ({ ...previous, [id]: { status: 'ready', skills: direct } }));
            return;
        }
        const fallback = requiredSkillsFor(selected.order, snapshot);
        setSkillInfo((previous) => ({ ...previous, [id]: { status: 'loading' } }));
        fetchRequiredSkills(dataApi, selected.order, snapshot.characteristics.rows).then((result) => {
            const best = result.keys.length === 0 && fallback.keys.length > 0
                ? { ...fallback, source: 'loaded data (the requirement query found none)' } : result;
            setSkillInfo((previous) => ({ ...previous, [id]: { status: 'ready', skills: best } }));
        }).catch((error: unknown) => {
            setSkillInfo((previous) => ({ ...previous, [id]: { status: 'ready', skills: {
                ...fallback, known: fallback.known && fallback.keys.length > 0,
                error: error instanceof Error ? error.message : 'Read failed.', source: 'loaded data (the requirement query failed)',
            } } }));
        });
        // dataApi is intentionally excluded; the host creates a new object per render.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selected?.id, snapshot, skillInfo]);

    const activeResources = useMemo(() => (snapshot?.resources.rows ?? [])
        .filter((row) => isActive(row) && (row.resourcetype === 2 || row.resourcetype === 3))
        .sort((a, b) => text(a.name).localeCompare(text(b.name))), [snapshot]);
    const effectiveAbsentId = absentId
        || lookupId(activeResources.find((row) => /^mike smith$/i.test(text(row.name)))?.bookableresourceid)
        || lookupId(activeResources[0]?.bookableresourceid);
    const coverage = useMemo(() => {
        if (!snapshot || !selected || requiredState?.status !== 'ready') return null;
        return coverageFor({ order: selected.order, absentResourceId: effectiveAbsentId, snapshot, required: requiredState.skills });
    }, [snapshot, selected, effectiveAbsentId, requiredState]);
    const eligibleCount = useMemo(() => {
        if (!snapshot || !selected || requiredState?.status !== 'ready' || requiredState.skills.keys.length === 0) return null;
        return coverageFor({ order: selected.order, absentResourceId: '', snapshot, required: requiredState.skills })
            .candidates.filter((candidate) => candidate.classification !== 'excluded').length;
    }, [snapshot, selected, requiredState]);

    useEffect(() => {
        if (!selectedId) return undefined;
        const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedId(''); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedId]);

    const invalidateAndRefresh = () => {
        delete windowStore[PAGE_CACHE];
        delete windowStore[PAGE_INFLIGHT];
        setSkillInfo({});
        setReloadKey((key) => key + 1);
        setData((previous) => ({ ...previous, loading: true }));
        setDraft(null);
    };
    const toggleSort = (key: QueueSortKey) => {
        setSort((current) => !current || current.key !== key ? { key, direction: 'asc' }
            : current.direction === 'asc' ? { key, direction: 'desc' } : null);
    };
    const openRow = (id: string) => { setSelectedId(id); setDrawerTab('status'); setDraft(null); };
    const priorityStyle = (color: string) => priorityPillStyle(color, dark);
    useLayoutEffect(() => {
        applyShellDark(dark);
        return () => applyShellDark(false);
    }, [dark]);
    useEffect(() => { storeTheme(dark); }, [dark]);

    const customerStatusPanel = () => {
        if (!snapshot || !selected) return null;
        const customerParts = snapshot.partsOrders.rows.filter((part) => isActive(part) && lookupId(part._cr5c8_account_value) === selected.customerId)
            .sort((a, b) => text(a.cr5c8_partordernumber).localeCompare(text(b.cr5c8_partordernumber)));
        const contacts = snapshot.contacts.rows.filter((row) => isActive(row)
            && (lookupId(row._parentcustomerid_value) === selected.customerId || lookupId(row._accountid_value) === selected.customerId));
        const customerOrderIds = new Set(snapshot.workOrders.rows.filter((row) => isActive(row) && lookupId(row._msdyn_serviceaccount_value) === selected.customerId)
            .map((row) => lookupId(row.msdyn_workorderid)));
        const relatedIds = new Set([selected.customerId, ...contacts.map((row) => lookupId(row.contactid)), ...customerOrderIds]);
        const callTime = (row: PhoneCallRow) => toMillis(row.actualstart) ?? toMillis(row.actualend) ?? toMillis(row.scheduledstart) ?? toMillis(row.createdon);
        const lastCall = snapshot.phoneCalls.rows.filter((row) => (row.statecode === 0 || row.statecode === 1) && relatedIds.has(lookupId(row._regardingobjectid_value)))
            .sort((a, b) => (callTime(b) ?? -Infinity) - (callTime(a) ?? -Infinity))[0];
        const partsPending = customerParts.some((part) => part.cr5c8_status !== DELIVERED_STATUS);
        const incomplete = data.errors.length > 0 || data.partial.length > 0;
        const generateDraft = () => {
            const result = buildCustomerStatus({
                customerId: selected.customerId, customerName: selected.customer,
                orders: snapshot.workOrders.rows, bookings: snapshot.bookings.rows, statuses: snapshot.bookingStatuses.rows,
                resources: snapshot.resources.rows, parts: snapshot.partsOrders.rows, contacts: snapshot.contacts.rows,
                calls: snapshot.phoneCalls.rows, incomplete,
            });
            setDraft({ workOrderId: selected.id, body: result.body });
        };
        return <>
            <dl className={styles.facts}>
                <dt className={styles.factLabel}>Customer</dt>
                <dd className={styles.factValue}>{selected.customer}{contacts.length > 0 && ` · ${contacts.slice(0, 2).map((row) => text(row.fullname, 'Contact')).join(', ')}`}</dd>
                <dt className={styles.factLabel}>Skill needed</dt>
                <dd className={styles.factValue}>{requiredState?.status !== 'ready' ? 'Loading…'
                    : requiredState.skills.labels.length > 0 ? requiredState.skills.labels.join(', ')
                        : requiredState.skills.error ? `Could not be read (${requiredState.skills.error})` : 'Not recorded on this work order'}</dd>
                <dt className={styles.factLabel}>Eligible technicians</dt>
                <dd className={styles.factValue}>{eligibleCount === null ? '—'
                    : <span className={`${styles.pill} ${eligibleCount >= MIN_ELIGIBLE ? styles.pillOk : styles.pillHigh}`}>
                        {eligibleCount} with the skill, in this territory{eligibleCount < MIN_ELIGIBLE ? ` — fewer than ${MIN_ELIGIBLE}` : ''}
                    </span>}</dd>
                <dt className={styles.factLabel}>Appointment</dt>
                <dd className={styles.factValue}>{selected.schedulingEvidence}</dd>
                <dt className={styles.factLabel}>Parts</dt>
                <dd className={styles.factValue}>{customerParts.length === 0 ? 'No parts orders recorded' : customerParts.map((part) =>
                    <div key={part.cr5c8_partsorderid}>{text(part.cr5c8_partordernumber, 'Parts order')} {text(part.cr5c8_partname)} — {statusLabel(part.cr5c8_status)}</div>)}</dd>
                <dt className={styles.factLabel}>Last call</dt>
                <dd className={styles.factValue}>{lastCall ? `${text(lastCall.subject, 'Call')}${callTime(lastCall) === null ? '' : `, ${easternDateTime(callTime(lastCall))}`}` : 'No related call recorded'}</dd>
            </dl>
            {selected.attention.length > 0
                ? <div className={`${styles.callout} ${styles.calloutWarn}`} role="status">
                    <strong>{selected.attention.join(' · ')}.</strong>{partsPending && ' Not all parts are recorded Delivered; “On Truck” is not “Delivered”.'}{selected.attention.includes('Past due') && ' The promised time has passed.'}
                </div>
                : <div className={`${styles.callout} ${styles.calloutOk}`} role="status">No blockers recorded in the loaded data.</div>}
            {isProtectedWorkOrder(selected.order) && <>
                <div><Button appearance="primary" onClick={generateDraft}>Draft customer update</Button></div>
                {draft?.workOrderId === selected.id && <>
                    <Textarea className={styles.textArea} textarea={{ className: styles.textAreaInner }} rows={draftRows(draft.body)} value={draft.body} onChange={(_, value) => setDraft({ workOrderId: selected.id, body: value.value })} aria-label="Editable customer update draft" />
                    <Text className={styles.small}>Evidence-based draft, not AI-generated. Review before sending; nothing is sent from this page.</Text>
                </>}
            </>}
        </>;
    };

    const recoverPanel = () => {
        if (!selected || !snapshot) return null;
        if (requiredState?.status !== 'ready' || !coverage) return <Text className={styles.small}>Loading the required skill for this work order…</Text>;
        const requiredNow = requiredState.skills;
        const qualified = coverage.candidates.some((candidate) => candidate.classification !== 'excluded');
        return <>
            <Text>If this technician is unavailable, who could cover it?</Text>
            <select className={styles.select} value={effectiveAbsentId} onChange={(event) => setAbsentId(event.target.value)} aria-label="Technician who is unavailable">
                {activeResources.map((resource) => <option key={resource.bookableresourceid} value={lookupId(resource.bookableresourceid)}>{text(resource.name, 'Unnamed resource')}</option>)}
            </select>
            <Text className={styles.small}>Required skill: {coverage.requiredSkillLabels.length > 0 ? coverage.requiredSkillLabels.join(', ')
                : `not recorded (${requiredNow.requirementRows} requirement and ${requiredNow.skillRows} skill rows found via ${requiredNow.source}${requiredNow.error ? `; error: ${requiredNow.error}` : ''})${requiredNow.skillRows > 0 ? `. Skill row as received: ${requiredNow.sample}` : ''}`}</Text>
            <div>
                {coverage.candidates.map((candidate) => <div className={styles.candidate} key={candidate.resource.bookableresourceid}>
                    <span className={styles.candidateName}>{text(candidate.resource.name, 'Unnamed resource')}</span>
                    <span className={`${styles.pill} ${candidate.skillMatch === 'yes' ? styles.pillOk : candidate.skillMatch === 'no' ? styles.pillHigh : ''}`}>
                        {candidate.skillMatch === 'yes' ? `Has ${coverage.requiredSkillLabels.join(', ')}` : candidate.skillMatch === 'no' ? `Missing ${candidate.missingSkills.join(', ')}` : 'Skills unknown'}
                    </span>
                    <span className={styles.small}>{candidate.classification === 'potential' ? 'Potential match' : candidate.classification === 'unknown' ? 'Unknown' : 'Not eligible'}</span>
                    {candidate.classification === 'unknown' && <Text className={styles.small}>{candidate.reasons.join(' ')}</Text>}
                </div>)}
                {coverage.candidates.length === 0 && <div className={styles.empty}>No other active technicians were found.</div>}
            </div>
            {!qualified && coverage.candidates.length > 0 && <div className={`${styles.callout} ${styles.calloutWarn}`} role="status">
                <strong>No qualified replacement.</strong> {coverage.requiredSkillLabels.join(', ') || 'This'} work cannot go to a technician without the recorded skill.
            </div>}
            <Text className={styles.small}>Skills and territory only. Availability and travel are not checked; validate in Schedule Assistant. Nothing is moved from this page.</Text>
        </>;
    };

    return (
        <FluentProvider theme={dark ? amoledTheme : webLightTheme} data-decision-board-root="">
        <main className={styles.root}>
            <header className={styles.masthead}>
                <div className={styles.brand}>
                    <img className={styles.logo} src={microsoftLogo} alt="Microsoft" referrerPolicy="no-referrer" />
                    <span className={styles.divider} aria-hidden="true">|</span>
                    <Text as="h1" className={styles.heading} size={500} weight="semibold">Decision Board</Text>
                </div>
                <span className={styles.spacer} />
                <button type="button" role="switch" aria-checked={dark} className={styles.themeSwitch} onClick={() => setDark((value) => !value)}
                    title="Switch the whole app between the default light look and AMOLED dark mode">
                    <span className={styles.switchTrack} aria-hidden="true"><span className={`${styles.switchThumb} ${dark ? styles.switchThumbOn : styles.switchThumbOff}`} /></span>
                    Dark mode
                </button>
                <Button appearance="subtle" onClick={invalidateAndRefresh} disabled={data.loading}>{data.loading ? 'Refreshing…' : 'Refresh'}</Button>
                <a className={styles.linkCopilot} href={copilotPreviewUrl} target="_blank" rel="noopener noreferrer" title="Opens the Copilot Studio authoring preview; requires author access"><CopilotLogo />Ask Dispatcher Copilot ↗</a>
                <a className={styles.linkFieldService} href={scheduleBoardUrl} target="_blank" rel="noopener noreferrer" title="Opens the Field Service Schedule Board in a new tab"><FieldServiceLogo />Open Schedule Board ↗</a>
            </header>
            <div className={styles.body}>
                <div className={styles.main}>
                    {data.errors.length > 0 && <div role="alert" className={styles.error}>
                        <Text weight="semibold">Some source datasets could not be read.</Text>
                        <ul>{data.errors.map((error) => <li key={error}>{error}</li>)}</ul>
                        <Button appearance="secondary" onClick={invalidateAndRefresh}>Retry source reads</Button>
                    </div>}
                    {data.partial.length > 0 && <div role="status" className={styles.warning}>Partial results: pagination could not be completed for {data.partial.join(', ')}. Do not treat totals as complete.</div>}
                    {data.loading && !snapshot && <div className={styles.empty}><Spinner label="Loading work orders…" /></div>}
                    {data.loading && snapshot && <div role="status" className={styles.notice}>Refreshing live data… the list shows the previous snapshot until reads finish.</div>}
                    {!snapshot && !data.loading && data.errors.length > 0 && <div className={styles.empty}>No source snapshot is available. Resolve the errors and retry; empty data is not assumed.</div>}
                    {snapshot && <>
                        <div className={styles.kpis} role="group" aria-label="Filter work">
                            {([
                                { key: 'all', label: 'Unscheduled', note: 'all open work', value: counts.all },
                                { key: 'high', label: 'High priority', note: 'handle first', value: counts.high },
                                { key: 'attention', label: 'Needs attention', note: 'parts pending or past due', value: counts.attention },
                            ] as const).map((item) => <button type="button" key={item.key} aria-pressed={filter === item.key}
                                className={`${styles.kpi} ${filter === item.key ? styles.kpiActive : ''}`} onClick={() => setFilter(item.key)}>
                                <span className={styles.kpiValue}>{item.value}</span>
                                <span className={styles.kpiLabel}>{item.label}</span>
                                <span className={styles.small}>{item.note}</span>
                            </button>)}
                        </div>
                        <div className={styles.sectionHeading}>
                            <Text as="h2" size={400} weight="semibold">Work to handle next</Text>
                            <Text className={styles.small}>{visibleRows.length} of {queue.length} · {sort ? `sorted by ${SORT_COLUMNS.find((column) => column.key === sort.key)?.label} (${sort.direction === 'asc' ? 'ascending' : 'descending'})` : 'ranked by priority, then due time'}</Text>
                            {sort && <Button appearance="transparent" size="small" onClick={() => setSort(null)}>Reset to ranked</Button>}
                        </div>
                        <div className={styles.card}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th scope="col" className={`${styles.th} ${styles.thStatic}`}><span className={styles.small}>#</span></th>
                                        {SORT_COLUMNS.map((column) => {
                                            const active = sort?.key === column.key;
                                            return <th scope="col" key={column.key} className={styles.th}
                                                aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
                                                <button type="button" className={`${styles.sortButton} ${active ? styles.sortActive : ''}`} onClick={() => toggleSort(column.key)}
                                                    aria-label={`Sort by ${column.label}`}>
                                                    {column.label}<span aria-hidden="true">{active ? (sort.direction === 'asc' ? ' ▲' : ' ▼') : ' ↕'}</span>
                                                </button>
                                            </th>;
                                        })}
                                    </tr>
                                </thead>
                                <tbody>
                                    {visibleRows.map((row, index) => <tr key={row.id} className={`${styles.tr} ${selectedId === row.id ? styles.trSelected : ''}`}
                                        aria-selected={selectedId === row.id} onClick={() => openRow(row.id)}>
                                        <td className={`${styles.td} ${styles.rank}`}>{index + 1}</td>
                                        <td className={styles.td}>
                                            <button type="button" className={styles.woButton} onClick={(event) => { event.stopPropagation(); openRow(row.id); }}>WO {row.label}</button>
                                            <div className={styles.small}>{row.summary}</div>
                                        </td>
                                        <td className={styles.td}>{row.customer}</td>
                                        <td className={styles.td}><span className={styles.pill} style={priorityStyle(row.priorityColor)}>{row.priority}</span></td>
                                        <td className={styles.td}>{dueLabel(row.deadline)}</td>
                                        <td className={styles.td}>{row.attention.length > 0 ? <span className={styles.flag}>⚠ {row.attention.join(' · ')}</span> : <span className={styles.small}>—</span>}</td>
                                    </tr>)}
                                </tbody>
                            </table>
                            {visibleRows.length === 0 && <div className={styles.empty}>{queue.length === 0 ? 'No unscheduled work orders were found.' : 'No work orders match this filter.'}</div>}
                        </div>
                        <Text className={styles.small}>Select a work order for customer status and cover options. Press Esc to close.</Text>
                    </>}
                    <footer className={styles.footer}>The dispatcher reviews and decides. This page does not change schedules or records.</footer>
                </div>
                {selected && <aside className={styles.drawer} aria-label="Work order details">
                    <div className={styles.drawerHead}>
                        <div>
                            <h2 className={styles.drawerTitle}>WO {selected.label} · {selected.summary}</h2>
                            <div className={styles.small}>{selected.customer} · <span className={styles.pill} style={priorityStyle(selected.priorityColor)}>{selected.priority}</span> · Due {dueLabel(selected.deadline)} ET</div>
                        </div>
                        <button type="button" className={styles.close} onClick={() => setSelectedId('')} aria-label="Close details">✕</button>
                    </div>
                    <div className={styles.tabs} role="tablist" aria-label="Work order sections">
                        {([{ key: 'status', label: 'Customer status' }, { key: 'recover', label: 'Recover' }] as const).map((item) =>
                            <button type="button" role="tab" key={item.key} aria-selected={drawerTab === item.key}
                                className={`${styles.tab} ${drawerTab === item.key ? styles.tabOn : ''}`} onClick={() => setDrawerTab(item.key)}>{item.label}</button>)}
                    </div>
                    <div className={styles.drawerBody} role="tabpanel">
                        {drawerTab === 'status' ? customerStatusPanel() : recoverPanel()}
                    </div>
                    <div className={styles.drawerFoot}>
                        <a className={styles.linkFieldService} target="_blank" rel="noopener noreferrer"
                            href={`${fieldServiceUrl}&pagetype=entityrecord&etn=msdyn_workorder&id=${selected.id}`}><FieldServiceLogo />Open in Field Service ↗</a>
                    </div>
                </aside>}
            </div>
        </main>
        </FluentProvider>
    );
};

export default GeneratedComponent;
