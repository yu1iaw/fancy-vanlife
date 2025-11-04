import { addNewUserToDB } from "@/actions/auth";
import tw from "@/lib/tailwind";
import { showToastMessage } from "@/lib/utils";
import { isClerkAPIResponseError, useSignUp } from "@clerk/clerk-expo";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Register() {
    const { callback } = useLocalSearchParams<{ callback?: string }>();
    const [name, setName] = useState('');
    const [emailAddress, setEmailAddress] = useState('');
    const [password, setPassword] = useState('');
    const [confirmedPassword, setConfirmedPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [pendingVerification, setPendingVerification] = useState(false);
    const [code, setCode] = useState('');
    const { isLoaded, signUp, setActive } = useSignUp();
    const router = useRouter();

    const onSignUpPress = async () => {
        if (!isLoaded) return
        if (!name.trim() || !emailAddress || !password || !confirmedPassword) {
            return showToastMessage('Fill all the fields.')
        }
        if (password.length < 8) {
            return showToastMessage('Password must be at least 8 chars long.')
        }
        if (password !== confirmedPassword) {
            return showToastMessage(`Passwords don't match.`)
        }

        setIsLoading(true)

        try {
            await signUp.create({
                emailAddress,
                password,
            })

            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
            setPendingVerification(true)
        } catch (err) {
            if (isClerkAPIResponseError(err)) {
                showToastMessage(
                    err.errors.map(e => e.message.match(/password/i) ? 'Password is too weak.' : e.message).join(' ')
                )
                console.warn(JSON.stringify(err, null, 2))
            }
        } finally {
            setIsLoading(false)
        }
    }

    
    const onVerifyPress = async () => {
        if (!isLoaded) return

        setIsLoading(true)

        try {
            const signUpAttempt = await signUp.attemptEmailAddressVerification({
                code,
            })

            if (signUpAttempt.status === 'complete') {
                await setActive({ session: signUpAttempt.createdSessionId })

                await addNewUserToDB(signUpAttempt.createdUserId, name, emailAddress, password)
                router.replace('/host')
            } else {
                showToastMessage('Something went wrong.')

                console.warn(JSON.stringify(signUpAttempt, null, 2))
            }
        } catch (err) {
            if (isClerkAPIResponseError(err)) {
                showToastMessage(err.errors.map(e => e.message).join(' '))

                console.warn(JSON.stringify(err, null, 2))
            } else {
                showToastMessage(JSON.stringify(err))

                console.error(err);
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <View style={tw`items-center px-6`}>
            <View style={tw`max-w-[500px] w-full gap-5`}>
                {!pendingVerification ? (
                    <>
                        <View>
                            <TextInput
                                value={name}
                                onChangeText={(name) => setName(name)}
                                placeholder="What's your name?"
                                autoCapitalize="none"
                                placeholderTextColor="gray"
                                style={tw.style(`bg-white h-10 rounded-t-md border-t border-l border-r border-b border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: "none" })}
                            />
                            <TextInput
                                value={emailAddress}
                                onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
                                placeholder="Email address"
                                autoCapitalize="none"
                                placeholderTextColor="gray"
                                keyboardType="email-address"
                                style={tw.style(`bg-white h-10 border-l border-r border-b border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: "none" })}
                            />
                            <TextInput
                                value={password}
                                onChangeText={(password) => setPassword(password)}
                                placeholder="Password"
                                autoCapitalize="none"
                                secureTextEntry={true}
                                placeholderTextColor="gray"
                                style={tw.style(`bg-white h-10 border-b border-l border-r border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: 'none' })}
                            />
                            <TextInput
                                value={confirmedPassword}
                                onChangeText={(password) => setConfirmedPassword(password)}
                                placeholder="Confirm password"
                                autoCapitalize="none"
                                secureTextEntry={true}
                                placeholderTextColor="gray"
                                style={tw.style(`bg-white h-10 rounded-b-md border-b border-l border-r border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: 'none' })}
                            />
                        </View>
                        <TouchableOpacity
                            onPress={onSignUpPress}
                            style={tw.style(`bg-[#ff8c38] landscape:h-[50px] h-12 justify-center items-center rounded-md shadow-sm`, { 'opacity-50': isLoading }, isLoading && { cursor: "wait" })}
                            disabled={isLoading}
                        >
                            <Text style={tw`font-raleway_semi text-white text-base`}>Continue</Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <Text style={tw`font-raleway_bold landscape:text-3xl landscape:my-5 text-xl mb-4`}>Verify your email</Text>
                        <TextInput
                            value={code}
                            onChangeText={(code) => setCode(code)}
                            placeholder="Enter your verification code"
                            placeholderTextColor="gray"
                            autoCapitalize="none"
                            keyboardType="numeric"
                            style={tw.style(`bg-white h-10 rounded-md border-[#d1d5db] px-[10px] font-raleway shadow-sm`, { outline: 'none' })}
                        />
                        <TouchableOpacity
                            onPress={onVerifyPress}
                            style={tw.style(`bg-[#ff8c38] landscape:h-[50px] h-12 justify-center items-center rounded-md shadow-sm`, { 'opacity-50': isLoading }, isLoading && { cursor: "wait" })}
                            disabled={isLoading}
                        >
                            <Text style={tw`font-raleway_semi text-white text-base`}>Verify</Text>
                        </TouchableOpacity>
                    </>
                )}
                <View style={tw`flex-row self-center items-center`}>
                    <Text style={tw`font-raleway_thin landscape:text-base`}>Already have an account?</Text>
                    <Link replace href={{ pathname: "/login", params: { callback } }} style={tw`p-1`}>
                        <Text style={tw`font-raleway_semi text-[#ff8c38] landscape:text-base`}>Log in</Text>
                    </Link>
                </View>
            </View>
        </View>
    )
}