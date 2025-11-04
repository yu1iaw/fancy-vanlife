import tw from "@/lib/tailwind";
import { Link, usePathname } from "expo-router";
import { View } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';


export const Header = () => {
    const pathname = usePathname();

    return (
        <View style={tw`flex-row items-center py-[10px] px-4 max-h-[110px] h-[${hp(15)}px]`}>
            <View style={tw`mr-auto`}>
                <Link href='/' style={tw`p-2 font-raleway_black landscape:text-[25px] text-[${wp(5)}px] uppercase`}>#VANLIFE</Link>
            </View>
            <View style={tw`flex-row landscape:gap-5 gap-[${wp(2)}px]`}>
                <Link
                    href='/host'
                    style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname.startsWith("/host") && 'activeLink')}
                >
                    Host
                </Link>
                <Link
                    href='/about'
                    style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname === "/about" && 'activeLink')}
                >
                    About
                </Link>
                <Link
                    href='/vans'
                    style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname.startsWith("/vans") && 'activeLink')}
                >
                    Vans
                </Link>
            </View>
        </View>
    )
}