import { renderHostVans } from "@/actions/ui";
import tw from "@/lib/tailwind";
import { useAuth } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import { ActivityIndicator, Text, View } from "react-native";


export default function Vans() {
    const { userId } = useAuth();

    const { promise } = useQuery({
        queryKey: ['host-vans', { viewLink: false, userId }],
        queryFn: () => renderHostVans(userId ?? '', false),
        enabled: !!userId
    })

    return (
        <View style={tw`flex-1 px-6`}>
            <Text style={tw`font-raleway_bold landscape:text-3xl text-xl mb-4`}
            >
                Your listed vans
            </Text>

            <Suspense fallback={<ActivityIndicator size="large" style={tw`m-auto`} />}>
                {promise}
            </Suspense>
        </View>
    )
}