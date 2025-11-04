import tw from "@/lib/tailwind";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';



export default function About() {
    const Wrapper = tw.prefixMatch('landscape') ? View : ScrollView;

    return (
        <Wrapper contentContainerStyle={tw`pb-8`} showsVerticalScrollIndicator={false}>
            <View style={tw`relative max-w-[1365px] max-h-[581px] w-full landscape:h-[${wp(95)}px] h-[${hp(55)}px] mx-auto`}>
                <Image
                    source={require('@/assets/images/about-hero.png')}
                    alt="About image"
                    style={tw`flex-1`}
                />
                <LinearGradient
                    colors={['rgba(0,0,0,0.5)', 'transparent']}
                    style={tw`absolute top-0 left-0 right-0 bottom-0`}
                />
            </View>
            <View style={tw`landscape:mb-12 mb-8 px-6 gap-5`}>
                <Text style={tw`text-[#161616] font-raleway_bold landscape:text-3xl text-[21px] leading-7 landscape:mt-4 mt-2`}>
                    Don’t squeeze in a sedan when you could relax in a van.
                </Text>
                <Text style={tw`text-[#161616] font-raleway_medium text-base`}>
                    Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch. (Hitch costs extra 😉)
                </Text>
                <Text style={tw`text-[#161616] font-raleway_medium text-base`}>
                    Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.
                </Text>
            </View>
            <View style={tw`mx-7 landscape:mb-10 bg-[#ffcc8d] p-8 rounded-md`}>
                <Text style={tw`text-[#161616] font-raleway_bold landscape:text-2xl text-lg`}
                >
                    Your destination is waiting.
                </Text>
                <Text style={tw`text-[#161616] font-raleway_bold landscape:text-2xl text-lg -mt-1`}
                >
                    Your van is ready.
                </Text>
                <Link href="/vans" asChild>
                    <TouchableOpacity activeOpacity={0.65} style={tw`self-start mt-8 landscape:px-5 p-3 justify-center items-center rounded-lg bg-[#161616] landscape:shadow-md shadow-sm`}>
                        <Text style={tw`text-white font-raleway_semi text-base`}>Explore our vans</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </Wrapper>
    )
}