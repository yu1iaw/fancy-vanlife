import { renderHostVanPricing } from "@/actions/ui";
import { useAuth } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import { Suspense } from "react";


export default function HostVanPricing() {
    const { id } = useLocalSearchParams();
    const { userId } = useAuth();


    const { promise } = useQuery({
        queryKey: ["host-van-pricing", id],
        queryFn: () => renderHostVanPricing(+id, userId || ''),
        enabled: !!id && !!userId
    })

    return (
        <Suspense>
            {promise}
        </Suspense>
    )
}