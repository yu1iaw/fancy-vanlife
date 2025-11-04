import { reviewsData } from "@/lib/placeholder-data";
import tw from "@/lib/tailwind";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


export default function Reviews() {
    const Wrapper = tw.prefixMatch('landscape') ? View : ScrollView;

    return (
        <Wrapper style={tw`flex-1 px-6`} showsVerticalScrollIndicator={false}>
            <View style={tw`gap-3 mb-8`}>
                <View style={tw`flex-row landscape:gap-4 gap-3 items-start`}>
                    <Text style={tw`font-raleway_bold landscape:text-[32px] text-2xl text-[#161616]`}>Your reviews</Text>
                    <Text style={tw`font-raleway text-base text-[#4d4d4d]`}>Last <Text style={tw`font-raleway_bold underline`}>30 days</Text></Text>
                </View>
                <Image
                    source={require('@/assets/images/reviews-graph.png')}
                    alt="Reviews graph"
                    style={tw`max-w-[500px] max-h-[350px] w-full landscape:min-h-[250px] landscape:h-[${wp(23)}px] h-[${wp(47)}px]`}
                    contentFit="contain"
                />
            </View>
            <View style={tw`landscape:pb-8`}>
                <Text style={tw`font-raleway_bold landscape:text-2xl text-xl text-[#161616]`}>Reviews (2)</Text>

                {reviewsData.map(review => (
                    <View key={review.id} style={tw`gap-4 my-2 py-5 border-b border-[#c7c7c7]`}>
                        <View style={tw`gap-2`}>
                            <View style={tw`flex-row`}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <MaterialCommunityIcons key={i} name="star" size={25} color="#ff8c38" />
                                ))}
                            </View>
                            <View style={tw`flex-row gap-3`}>
                                <Text style={tw`font-raleway_semi text-base text-[#161616]`}>{review.name}</Text>
                                <Text style={tw`font-raleway text-[#8c8c8c] text-base`}>{review.date}</Text>
                            </View>
                        </View>
                        <Text style={tw`font-raleway text-[#161616] text-base`}>{review.text}</Text>
                    </View>
                ))}

            </View>
        </Wrapper>
    )
}