'use server'

import { HostVan, HostVanDetail, HostVanPhotos, HostVanPricing } from "@/components/host/host-van-server";
import { HostVans } from "@/components/host/host-vans";
import { Van } from "@/components/van/van-server";
import { Vans } from "@/components/vans/vans";


export async function renderVans(filter?: string) {
    return <Vans filter={filter} />
}

export async function renderVan(vanId: number) {
    return <Van vanId={vanId} />
}

export async function renderHostVans(userId: string, viewLink?: boolean) {
    return <HostVans viewLink={viewLink} userId={userId} />
}

export async function renderHostVan(vanId: number, userId: string) {
    return <HostVan vanId={vanId} userId={userId} />
}

export async function renderHostVanDetail(vanId: number, userId: string) {
    return <HostVanDetail vanId={vanId} userId={userId} />
}
export async function renderHostVanPricing(vanId: number, userId: string) {
    return <HostVanPricing vanId={vanId} userId={userId} />
}

export async function renderHostVanPhotos(vanId: number, userId: string) {
    return <HostVanPhotos vanId={vanId} userId={userId} />
}