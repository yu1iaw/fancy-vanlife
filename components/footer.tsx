import tw from "@/lib/tailwind";
import { showToastMessage } from "@/lib/utils";
import { SignedIn, useAuth } from "@clerk/clerk-expo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


export const Footer = () => {
    const { signOut } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut({ redirectUrl: '/' });
        } catch (err) {
            // See https://clerk.com/docs/guides/development/custom-flows/error-handling
            // for more info on error handling
            console.error(JSON.stringify(err, null, 2))
            showToastMessage(JSON.stringify(err))
        }
    }


    return (
        <View style={tw`flex-row bg-[#161616] max-h-[74px] h-[${hp(12)}px]`}>
            <View style={tw`flex-1 translate-x-1/2`}>
                <Text style={tw`text-[#aaa] font-raleway_medium m-auto`}>&#169; 2025 #VANLIFE</Text>
            </View>
            <View style={tw`flex-1`}>
                <SignedIn>
                    {/* <Link href={'/'} asChild> */}
                    <TouchableOpacity onPress={handleSignOut} style={tw`px-5 py-2 ml-auto my-auto`}>
                        <MaterialCommunityIcons name="location-exit" size={24} color="#aaa" />
                    </TouchableOpacity>
                    {/* </Link> */}
                </SignedIn>
            </View>
        </View>
    )
}