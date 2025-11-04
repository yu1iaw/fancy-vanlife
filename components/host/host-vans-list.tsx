'use client'

import tw from "@/lib/tailwind";
import { Van } from "@/lib/types";
import { Image } from "expo-image";
import { Link, RelativePathString, usePathname } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";


export const HostVansList = ({ vans, viewLink = true }: { vans: Van[], viewLink?: boolean }) => {
    const pathname = usePathname();
    const Wrapper = viewLink ? View : Link;
    const isLandscape = tw.prefixMatch('landscape');
    const OuterWrapper = isLandscape ? View : ScrollView;

    return (
        <OuterWrapper style={tw`pb-8`} showsVerticalScrollIndicator={false} nestedScrollEnabled>
            {
                vans.map(van => (
                    <Wrapper
                        key={van.id}
                        href={!viewLink ? { pathname: `/host/vans/[id]`, params: { id: van.id, pathname } } : undefined as any as RelativePathString}
                        asChild
                    >
                        <Pressable style={tw`bg-white flex-row gap-4 items-center mb-4 py-[18px] px-6`} disabled={viewLink}>
                            <Image
                                source={van.image_url}
                                alt={van.name}
                                style={tw`w-[70px] h-[70px] rounded-md`}
                            />
                            <View>
                                <Text style={tw`font-raleway_bold text-[#161616] landscape:text-[19px] text-base`}>{van.name}</Text>
                                <Text style={tw`font-raleway_semi text-[#161616] landscape:text-base`}>${van.price}/day</Text>
                            </View>
                            {viewLink && (
                                <Link
                                    href={{ pathname: `/host/vans/[id]`, params: { id: van.id, pathname } }}
                                    style={tw`font-raleway text-[#161616] landscape:text-base ml-auto p-2`}
                                >
                                    View
                                </Link>
                            )}
                        </Pressable>
                    </Wrapper>
                ))
            }
        </OuterWrapper>
    )
}