import tw from "@/lib/tailwind";
import { showToastMessage } from "@/lib/utils";
import { isClerkAPIResponseError, useSignIn } from "@clerk/clerk-expo";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Login() {
    const { callback } = useLocalSearchParams<{ callback?: string }>();
    const [emailAddress, setEmailAddress] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { signIn, setActive, isLoaded } = useSignIn();
    const router = useRouter();

    const onSignInPress = async () => {
        if (!isLoaded) return;
        if (!emailAddress || !password) {
            return showToastMessage('Fill all the fields.')
        }

        setIsLoading(true);

        try {
            const signInAttempt = await signIn.create({
                identifier: emailAddress,
                password,
            })

            if (signInAttempt.status === 'complete') {
                await setActive({ session: signInAttempt.createdSessionId })
                router.replace((callback ?? '/host') as '/host');
            } else {
                showToastMessage('Something went wrong.');

                console.warn(JSON.stringify(signInAttempt, null, 2))
            }
        } catch (err) {
            if (isClerkAPIResponseError(err)) {
                showToastMessage(
                    err.errors.map(e => e.message.match(/password/i) ? 'Password is incorrect.' : e.message).join(' ')
                );

                console.warn(JSON.stringify(err, null, 2));
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <View style={tw`items-center px-6`}>
            <View style={tw`max-w-[500px] w-full gap-5`}>
                <View>
                    <TextInput
                        value={emailAddress}
                        onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
                        placeholder="yuliavasyl@ukr.net"
                        autoCapitalize="none"
                        placeholderTextColor="gray"
                        keyboardType="email-address"
                        style={tw.style(`bg-white h-10 rounded-t-md border-t border-l border-r border-b border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: "none" })}
                    />
                    <TextInput
                        value={password}
                        onChangeText={(password) => setPassword(password)}
                        placeholder="gfhjkm.km"
                        autoCapitalize="none"
                        secureTextEntry={true}
                        placeholderTextColor="gray"
                        style={tw.style(`bg-white h-10 rounded-b-md border-b border-l border-r border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: 'none' })}
                    />
                </View>
                <TouchableOpacity
                    onPress={onSignInPress}
                    style={tw.style(`bg-[#ff8c38] landscape:h-[50px] h-12 justify-center items-center rounded-md shadow-sm`, { 'opacity-50': isLoading }, isLoading && { cursor: "wait" })}
                    disabled={isLoading}
                >
                    <Text style={tw`font-raleway_semi text-white text-base`}>Log in</Text>
                </TouchableOpacity>
                <View style={tw`flex-row self-center items-center`}>
                    <Text style={tw`font-raleway_thin landscape:text-base`}>Don't have an account yet?</Text>
                    <Link replace href={{ pathname: "/register", params: { callback } }} style={tw`p-1`}>
                        <Text style={tw`font-raleway_semi text-[#ff8c38] landscape:text-base`}>Create one now</Text>
                    </Link>
                </View>
            </View>
        </View>
    )
}