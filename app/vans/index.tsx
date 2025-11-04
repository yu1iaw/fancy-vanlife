import { renderVans } from "@/actions/ui";
import { VansFilter } from "@/components/vans/vans-filter";
import tw from "@/lib/tailwind";
import { useQuery } from "@tanstack/react-query";
import { useGlobalSearchParams } from "expo-router";
import { Suspense } from "react";
import { ActivityIndicator, Text, View } from "react-native";


export default function Vans() {
    const { type } = useGlobalSearchParams<{ type?: string }>();
    const { promise } = useQuery({
        queryKey: ['vans', { type }],
        queryFn: () => renderVans(type)
    })

    return (
        <View style={tw`flex-1 px-6`}>
            <Text style={tw`font-raleway_bold landscape:text-3xl landscape:my-5 text-xl mb-4`}>Explore our van options</Text>
            <VansFilter filter={type} />

            <Suspense fallback={<ActivityIndicator size="large" style={tw`m-auto`} />}>
                {promise}
            </Suspense>
        </View>

    )
}