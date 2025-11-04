import tw from "@/lib/tailwind";
import { Link, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Suspense } from "react";
import { renderVan } from "@/actions/ui";
import { useQuery } from "@tanstack/react-query";


export default function Van() {
    const { id, type } = useLocalSearchParams();
    const { promise } = useQuery({
        queryKey: ['van', id],
        queryFn: () => renderVan(+id),
        enabled: !!id
    })

    return (
        <View style={tw`flex-1 px-6`}>
            <Link
                href={{ pathname: '/vans', params: { type } }}
                asChild
            >
                <Pressable style={tw`landscape:ml-4 -ml-2 flex-row items-start gap-1 self-start px-4`}>
                    <MaterialCommunityIcons
                        name="arrow-left-thin"
                        size={24} color="black"
                    />
                    <Text style={tw`font-raleway_medium text-base landscape:mb-8 mb-5`}>
                        Back to {type ?? 'all'} vans
                    </Text>
                </Pressable>

            </Link>

            <Suspense fallback={<ActivityIndicator size="large" style={tw`m-auto`} />}>
                {promise}
            </Suspense>
        </View>
    )
}