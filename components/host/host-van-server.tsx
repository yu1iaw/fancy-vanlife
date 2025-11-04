import 'server-only';

import { getHostVan } from '@/lib/server-utils';
import { HostVanClient, HostVanDetailClient, HostVanPhotosClient, HostVanPricingClient } from './host-van-client';
import { Text } from 'react-native';


export const HostVan = async ({ vanId, userId }: { vanId: number, userId: string }) => {
    const van = await getHostVan(vanId, userId);

    if (!van) {
        return (
            <Text
                style={{
                    fontFamily: 'Raleway_500Medium',
                    fontSize: 18,
                    textAlign: "center",
                    color: '#4d4d4d'
                }}
            >
                Nothing found
            </Text>
        )
    }

    return <HostVanClient van={van} />
}

export const HostVanDetail = async ({ vanId, userId }: { vanId: number, userId: string }) => {
    const van = await getHostVan(vanId, userId);

    if (!van) return null;

    return <HostVanDetailClient van={van} />
}

export const HostVanPricing = async ({ vanId, userId }: { vanId: number, userId: string }) => {
    const van = await getHostVan(vanId, userId);

    if (!van) return null;

    return <HostVanPricingClient van={van} />
}

export const HostVanPhotos = async ({ vanId, userId }: { vanId: number, userId: string }) => {
    const van = await getHostVan(vanId, userId);

    if (!van) return null;

    return <HostVanPhotosClient van={van} />
}