import 'server-only';

import { getVan } from '@/lib/server-utils';
import { VanClient } from './van-client';


export const Van = async ({ vanId }: { vanId: number }) => {
    const van = await getVan(vanId);

    if (!van) return null;

    return <VanClient van={van} />
}