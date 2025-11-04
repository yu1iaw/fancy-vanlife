import { Text, TouchableOpacity, View } from "react-native";
import tw from '@/lib/tailwind';
import { ImageBackground } from "expo-image";
import { Link } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';


export default function Home() {
  return (
    <View style={tw`flex-1`}>
      <ImageBackground
        source={require('@/assets/images/home-hero.png')}
        alt='Home image'
        style={tw`w-full min-h-[350px] py-11 px-6 gap-8`}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.7)', 'transparent']}
          style={tw`absolute top-0 left-0 right-0 bottom-0`}
        />

        <Text style={tw`text-white font-raleway_bold landscape:text-4xl text-2xl landscape:mt-4`}>
          You got the travel plans, we got the travel vans.
        </Text>
        <Text style={tw`text-white font-raleway_medium landscape:text-lg text-base`}>
          Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
        </Text>
        <Link href="/vans" asChild>
          <TouchableOpacity style={tw`landscape:p-3 p-2 mt-auto rounded-md bg-[#ff8c38] landscape:shadow-md shadow-sm`}>
            <Text style={tw`font-raleway_semi text-white landscape:text-[19px] text-base text-center`}>Find your van</Text>
          </TouchableOpacity>
        </Link>
      </ImageBackground>
    </View>
  );
}
