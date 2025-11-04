import { renderHostVans } from "@/actions/ui";
import tw from "@/lib/tailwind";
import { useAuth } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import { Suspense } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


export default function Dashboard() {
    const { userId } = useAuth();

    const { promise } = useQuery({
        queryKey: ['host-vans', { viewLink: true, userId }],
        queryFn: () => renderHostVans(userId ?? '', true),
        enabled: !!userId
    })

    const Wrapper = tw.prefixMatch('landscape') ? View : ScrollView;

    return (
        <Wrapper showsVerticalScrollIndicator={false}>
            <View style={tw`bg-[#ffead0] flex-row items-center justify-between px-6 landscape:py-9 py-6`}>
                <View style={tw`gap-4`}>
                    <Text style={tw`font-raleway_bold landscape:text-4xl text-xl text-[#161616]`}>Welcome!</Text>
                    <Text style={tw`font-raleway text-base text-[#4d4d4d]`}>Income last <Text style={tw`font-raleway_bold underline`}>30 days</Text></Text>
                    <Text style={tw`font-raleway_black landscape:text-[43px] landscape:leading-snug text-[#161616] text-2xl`}>$2,260</Text>
                </View>
                <Link href="/host/income" style={tw`font-raleway landscape:text-base text-[15px] landscape:p-3 p-2`}>Details</Link>
            </View>
            <View style={tw`bg-[#ffddb2] flex-row items-center justify-between px-6 landscape:py-7 py-6`}>
                <View style={tw`flex-row items-center gap-3`}>
                    <Text style={tw`font-raleway_bold landscape:text-2xl text-lg`}>Review score</Text>
                    <View style={tw`flex-row items-center gap-1`}>
                        <MaterialCommunityIcons name="star" size={25} color="#ff8c38" />
                        <Text style={tw`font-raleway_bold text-[#161616] landscape:text-xl text-base`}>
                            5.0<Text style={tw`text-[#4d4d4d] font-raleway`}>/5</Text>
                        </Text>
                    </View>
                </View>
                <Link href="/host/reviews" style={tw`font-raleway landscape:text-base text-[15px] landscape:p-3 p-2`}>Details</Link>
            </View>

            <View style={tw`h-[${hp(55)}px] pt-8 px-6 landscape:pt-14`}>
                <View style={tw`flex-row justify-between items-center mb-4`}>
                    <Text style={tw`font-raleway_bold landscape:text-2xl text-xl`}>Your listed vans</Text>
                    <Link href="/host/vans" style={tw`font-raleway landscape:text-base text-[15px] landscape:p-3 p-2`}>View all</Link>
                </View>
                <Suspense fallback={<ActivityIndicator size="large" style={tw`m-auto`} />}>
                    {promise}
                </Suspense>
            </View>
        </Wrapper>
    )
}