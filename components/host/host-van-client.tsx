'use client'

import tw from "@/lib/tailwind";
import { Van } from "@/lib/types";
import { Image } from "expo-image";
import { Text, View } from "react-native";
import { HostVanNavLinks } from "./host-van-nav-links";


export const HostVanClient = ({ van }: { van: Van }) => {
    return (
        <>
            <View style={tw`flex-row gap-5 items-center`}>
                <Image
                    source={van.image_url}
                    alt={van.name}
                    style={tw`w-[160px] h-[160px] rounded-md`}
                />
                <View style={tw`flex-1`}>
                    <View style={tw.style('self-start bg-[#ffead0] h-[34px] landscape:px-[26px] px-4 rounded-md')}>
                        <Text style={tw`font-raleway text-[#161616] text-base m-auto`}>{van.type}</Text>
                    </View>
                    <Text style={tw`font-raleway_bold text-[#161616] landscape:text-[26px] text-base mt-6 mb-[6px]`}>{van.name}</Text>
                    <Text style={tw`font-raleway_semi text-[#161616] landscape:text-xl text-[15px]`}>${van.price}<Text style={tw`font-raleway_thin`}>/day</Text></Text>
                </View>
            </View>

            <HostVanNavLinks />
        </>
    )
}

export const HostVanDetailClient = ({ van }: { van: Van }) => {
    return (
        <View style={tw`gap-3`}>
            <Text style={tw`font-raleway_bold text-sm`}>Name: <Text style={tw`font-raleway_medium`}>{van.name}</Text></Text>
            <Text style={tw`font-raleway_bold text-sm`}>Category: <Text style={tw`font-raleway_medium`}>{van.type}</Text></Text>
            <Text style={tw`font-raleway_bold text-sm`}>Description: <Text style={tw`font-raleway_medium`}>{van.description}</Text></Text>
            <Text style={tw`font-raleway_bold text-sm`}>Visibility: <Text style={tw`font-raleway_medium`}>Public</Text></Text>
        </View>
    )
}

export const HostVanPricingClient = ({ van }: { van: Van }) => {
    return (
        <Text style={tw`font-raleway_medium text-[#161616] landscape:text-2xl text-base`}>${van.price}<Text style={tw`text-[#4d4d4d] landscape:text-base`}>/day</Text></Text>
    )
}

export const HostVanPhotosClient = ({ van }: { van: Van }) => {
    return (
        <Image
            source={van.image_url}
            alt={van.name}
            style={tw`w-[100px] h-[100px] rounded-md`}
        />
    )
}