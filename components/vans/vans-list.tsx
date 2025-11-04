"use client"

import tw from "@/lib/tailwind";
import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { Image } from 'expo-image';
import { Van } from "@/lib/types";


export const VansList = ({ vans, filter }: { vans: Van[], filter?: string }) => {
    const isLandscape = tw.prefixMatch('landscape');
    const Wrapper = isLandscape ? View : ScrollView;

    return (
        <Wrapper
            style={tw`landscape:mt-14 mt-7`}
            showsVerticalScrollIndicator={false}
        >
            <View style={tw`flex-row flex-wrap justify-center landscape:gap-x-[34px] landscape:gap-y-[34px] gap-x-4 gap-y-6 landscape:pb-20 pb-7`}>
                {
                    vans.map(van => (
                        <Link
                            href={{ pathname: `/vans/[id]`, params: { id: van.id, type: filter } }}
                            asChild
                            key={van.id}
                        >
                            <Pressable>
                                <Image
                                    source={van.image_url}
                                    style={tw`max-w-[599px] max-h-[599px] landscape:w-[${wp(47)}px] landscape:h-[${wp(47)}px] w-[${wp(41)}px] h-[${wp(41)}px] rounded-md`}
                                    alt={van.name}
                                />
                                <View style={tw`gap-2 mt-2`}>
                                    <Text style={tw`font-raleway_bold text-[#161616] landscape:text-[19px] text-base`}>{van.name}</Text>
                                    <Text style={tw`font-raleway_semi text-[#161616] landscape:text-base`}>${van.price}<Text style={tw`font-raleway_thin`}>/day</Text></Text>
                                </View>
                                <View style={tw.style('self-start bg-[#ffead0] h-[34px] landscape:px-[26px] px-4 my-2 rounded-md', {
                                    'bg-[#e17654]': van.type === "simple",
                                    'bg-[#115e59]': van.type === "rugged",
                                    'bg-[#161616]': van.type === "luxury"
                                })}>
                                    <Text style={tw`font-raleway text-[#ffead0] landscape:text-base m-auto`}>{van.type}</Text>
                                </View>
                            </Pressable>
                        </Link>
                    ))
                }
            </View>
        </Wrapper>
    )
}