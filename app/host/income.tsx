import { transactionsData } from "@/lib/placeholder-data";
import tw from "@/lib/tailwind";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


export default function Income() {
    const Wrapper = tw.prefixMatch('landscape') ? View : ScrollView;

    return (
        <Wrapper style={tw`flex-1 px-6`} showsVerticalScrollIndicator={false}>
            <View style={tw`landscape:gap-4 gap-3`}>
                <View style={tw`flex-row landscape:gap-4 gap-3 items-start`}>
                    <Text style={tw`font-raleway_bold landscape:text-[32px] text-2xl text-[#161616]`}>Income</Text>
                    <Text style={tw`font-raleway text-base text-[#4d4d4d]`}>Last <Text style={tw`font-raleway_bold underline`}>30 days</Text></Text>
                </View>
                <Text style={tw`font-raleway_black landscape:text-[43px] landscape:leading-normal text-[#161616] text-2xl`}>$2,260</Text>
            </View>
            <Image
                source={require('@/assets/images/income-graph.png')}
                alt="Income graph"
                style={tw`max-w-[500px] max-h-[450px] w-full landscape:min-h-[350px] landscape:h-[${wp(32)}px] h-[${wp(72)}px]`}
                contentFit="contain"
            />
            <View style={tw`landscape:mt-14 mt-8 gap-4`}>
                <Text style={tw`font-raleway_bold landscape:text-2xl text-xl text-[#161616]`}>Your transactions (3)</Text>
                <Text style={tw`font-raleway text-base text-[#4d4d4d]`}>
                    Last <Text style={tw`font-raleway_bold underline`}>30 days</Text>
                </Text>
            </View>
            <View style={tw`gap-7 pt-5 pb-8`}>
                {transactionsData.map(t => (
                    <View key={t.id} style={tw`flex-row justify-between items-center bg-white px-7 landscape:py-9 py-7 rounded-md`}>
                        <Text style={tw`font-raleway_semi landscape:text-4xl text-2xl text-[#161616]`}>${t.amount}</Text>
                        <Text style={tw`font-raleway_medium landscape:text-xl text-base text-[#4d4d4d]`}>{t.date}</Text>
                    </View>
                ))}
            </View>
        </Wrapper>
    )
}