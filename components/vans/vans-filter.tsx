import tw from "@/lib/tailwind";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";


export const VansFilter = ({ filter }: { filter?: string }) => {
    return (
        <View style={tw`flex-row flex-wrap landscape:gap-4 gap-3`}>
            <Link href={'/vans?type=simple'} asChild>
                <Pressable style={tw.style('bg-[#ffead0] h-[34px] landscape:py-2 landscape:px-[26px] px-3 rounded-md', filter === 'simple' && 'bg-[#e17654]')}>
                    <Text style={tw.style(`text-[#4d4d4d] font-raleway m-auto`, filter === 'simple' && 'text-[#ffead0]')}>Simple</Text>
                </Pressable>
            </Link>
            <Link href={'/vans?type=luxury'} asChild>
                <Pressable style={tw.style('bg-[#ffead0] h-[34px] landscape:py-2 landscape:px-[26px] px-3 rounded-md', filter === 'luxury' && 'bg-[#161616]')}
                >
                    <Text style={tw.style('font-raleway text-[#4d4d4d] m-auto', filter === "luxury" && 'text-[#ffead0]')}>Luxury</Text>
                </Pressable>
            </Link>
            <Link href={'/vans?type=rugged'} asChild>
                <Pressable style={tw.style('bg-[#ffead0] h-[34px] landscape:py-2 landscape:px-[26px] px-3 rounded-md', filter === 'rugged' && 'bg-[#115e59]')}
                >
                    <Text style={tw.style('font-raleway text-[#4d4d4d] m-auto', filter === "rugged" && 'text-[#ffead0]')}>Rugged</Text>
                </Pressable>
            </Link>
            {filter && (
                <Link href={'/vans'} asChild>
                    <Pressable style={tw.style('h-[34px] landscape:py-2 landscape:px-[26px] px-3 rounded-md underline')}
                    >
                        <Text style={tw`font-raleway text-[#4d4d4d] m-auto`}>Clear</Text>
                    </Pressable>
                </Link>
            )}
        </View>
    )
}