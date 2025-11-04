import { renderHostVan } from "@/actions/ui";
import tw from "@/lib/tailwind";
import { useAuth } from "@clerk/clerk-expo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useQuery } from "@tanstack/react-query";
import { Link, Slot, useLocalSearchParams } from "expo-router";
import { Suspense } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";


export default function HostVanLayout() {
    const { id, pathname } = useLocalSearchParams<{ id: string, pathname?: '/host' | '/host/vans' }>();
    const { userId } = useAuth();

    const { promise } = useQuery({
        queryKey: ['host-van-layout', id, userId],
        queryFn: () => renderHostVan(+id, userId || ''),
        enabled: !!id && !!userId
    })

    const SlotWrapper = tw.prefixMatch('landscape') ? View : ScrollView;


    return (
        <View style={tw`landscape:flex-none landscape:pb-8 flex-1 px-6`}>
            <Link
                href={{ pathname: pathname ?? '/host' }}
                asChild
            >
                <Pressable style={tw`landscape:ml-4 -ml-2 flex-row items-start gap-1 self-start px-4`}>
                    <MaterialCommunityIcons
                        name="arrow-left-thin"
                        size={24} color="black"
                    />
                    <Text style={tw`font-raleway_medium text-base landscape:mb-8 mb-5`}>
                        Back to all vans
                    </Text>
                </Pressable>
            </Link>

            <Suspense fallback={<ActivityIndicator size="large" style={tw`m-auto`} />}>
                <SlotWrapper
                    style={tw`bg-white rounded-md landscape:p-6`}
                    contentContainerStyle={tw`p-4`}
                    showsVerticalScrollIndicator={false}
                >
                    {promise}
                    <Slot />
                </SlotWrapper>
            </Suspense>

        </View>
    )
}