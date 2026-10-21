import * as React from 'react';
import { createRoot } from 'react-dom/client';
import Page from '../pages/4ded1cbb-de53-4990-9416-00e5e8502fa3/page';
import fixtures from './fixtures-live.json';

// Local preview harness: renders the real page against a snapshot of the live Dataverse data, read-only.
const data = fixtures as unknown as Record<string, unknown[]>;
const dataApi = {
    queryTable: async (table: string) => ({ rows: data[table] ?? [], hasMoreRows: false }),
    createRow: async () => { throw new Error('read-only preview'); },
    updateRow: async () => { throw new Error('read-only preview'); },
    deleteRow: async () => { throw new Error('read-only preview'); },
};
const Component = Page as unknown as React.ComponentType<{ dataApi: typeof dataApi }>;
createRoot(document.getElementById('root') as HTMLElement).render(<Component dataApi={dataApi} />);
