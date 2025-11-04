import 'server-only';

import { getHostVans } from '@/lib/server-utils';
import { HostVansList } from './host-vans-list';


export const HostVans = async ({ viewLink, userId }: { viewLink?: boolean, userId: string }) => {
    const hostVans = await getHostVans(userId);

    if (!hostVans.length) return null;

    return <HostVansList vans={hostVans} viewLink={viewLink} />
}