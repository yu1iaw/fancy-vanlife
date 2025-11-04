import { renderHostVanDetail } from "@/actions/ui";
import { useAuth } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import { Suspense } from "react";


export default function HostVanDetail() {
    const { id } = useLocalSearchParams();
    const { userId } = useAuth();

    const { promise } = useQuery({
        queryKey: ["host-van-detail", id, userId],
        queryFn: () => renderHostVanDetail(+id, userId || ''),
        enabled: !!id && !!userId
    })

    return (
        <Suspense>
            {promise}
        </Suspense>
    )
}