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

const quisitiveLogo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAmUAAABkCAYAAADHTEerAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTExIDc5LjE1ODMyNSwgMjAxNS8wOS8xMC0wMToxMDoyMCAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTUgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6OEY5NkQwRjk0MTI1MTFFNkIwM0I4MDA1QkFFMDg4MzEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6OEY5NkQwRkE0MTI1MTFFNkIwM0I4MDA1QkFFMDg4MzEiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo4Rjk2RDBGNzQxMjUxMUU2QjAzQjgwMDVCQUUwODgzMSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo4Rjk2RDBGODQxMjUxMUU2QjAzQjgwMDVCQUUwODgzMSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PjDOUM0AAC6sSURBVHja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';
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
        logo: { width: '120px', maxWidth: '100%', height: 'auto', display: 'block' },
        logoDark: { filter: 'invert(1)' },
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
                    <img className={dark ? `${styles.logo} ${styles.logoDark}` : styles.logo} src={quisitiveLogo} alt="Quisitive" />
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
