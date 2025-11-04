import tw from "@/lib/tailwind";
import { Link, usePathname } from "expo-router";
import { View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


export const HostNavLinks = () => {
    const pathname = usePathname();

    return (
        <View style={tw`flex-row landscape:gap-5 gap-[${wp(2)}px] landscape:mb-[30px] landscape:ml-4 mb-5`}>
            <Link href="/host" style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname === "/host" && 'activeLink')}>Dashboard</Link>
            <Link href="/host/income" style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname === "/host/income" && 'activeLink')}>Income</Link>
            <Link href="/host/vans" style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname.startsWith("/host/vans") && 'activeLink')}>Vans</Link>
            <Link href="/host/reviews" style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, pathname === "/host/reviews" && 'activeLink')}>Reviews</Link>
        </View>
    )
}