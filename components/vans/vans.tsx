import 'server-only';

import { getAllVans } from '@/lib/server-utils';
import { VansList } from './vans-list';


export const Vans = async ({ filter }: { filter?: string }) => {
    const vans = await getAllVans(filter);

    if (!vans.length) return null;

    return <VansList vans={vans} filter={filter} />
}