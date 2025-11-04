'use client'

import tw from "@/lib/tailwind";
import { Van } from "@/lib/types";
import { Image } from "expo-image";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


export const VanClient = ({ van }: { van: Van }) => {
    const isLandscape = tw.prefixMatch('landscape');
    const Wrapper = isLandscape ? View : ScrollView;

    return (
        <Wrapper showsVerticalScrollIndicator={false}>
            <Image
                source={van.image_url}
                alt={`Photo of ${van.name}`}
                style={tw`max-w-[1250px] max-h-[1250px] landscape:w-[${wp(95)}px] landscape:h-[${wp(95)}px] w-full h-[${wp(90)}px] rounded-md landscape:mb-11 mb-5 mx-auto`}
            />
            <View style={tw`gap-3`}>
                <View style={tw.style('self-start bg-[#ffead0] h-[34px] landscape:px-[26px] px-4 rounded-md', {
                    'bg-[#e17654]': van.type === "simple",
                    'bg-[#115e59]': van.type === "rugged",
                    'bg-[#161616]': van.type === "luxury"
                })}>
                    <Text style={tw`font-raleway_medium text-[#ffead0] text-base m-auto`}>{van.type}</Text>
                </View>
                <Text style={tw`font-raleway_bold text-[#161616] landscape:text-2xl text-lg`}>{van.name}</Text>
                <Text style={tw`font-raleway_semi text-[#161616] text-base`}>${van.price}<Text style={tw`font-raleway_thin`}>/day</Text></Text>
                <Text style={tw`font-raleway text-[#161616] landscape:text-xl text-base`}>{van.description}</Text>
            </View>
            <TouchableOpacity style={tw`landscape:p-3 p-2 my-5 rounded-md bg-[#ff8c38] landscape:shadow-md shadow-sm`}>
                <Text style={tw`font-raleway_semi text-white landscape:text-[19px] text-base text-center`}>Rent this van</Text>
            </TouchableOpacity>
        </Wrapper>
    )
}