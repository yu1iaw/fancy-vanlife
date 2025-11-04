import tw from "@/lib/tailwind";
import { Link, useLocalSearchParams, usePathname } from "expo-router";
import { View } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';


export const HostVanNavLinks = () => {
    const pathname = usePathname();
    const segment = pathname.split('/').at(-1);
    const params = useLocalSearchParams<{ id: string, pathname?: string }>();

    return (
        <View style={tw`flex-row landscape:gap-5 gap-[${wp(2)}px] landscape:my-[25px] my-4 -ml-2`}>
            <Link
                href={{ pathname: '/host/vans/[id]', params }}
                style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, segment?.match(/\d+/) && 'activeLink')}
            >
                Details
            </Link>
            <Link
                href={{ pathname: '/host/vans/[id]/pricing', params }}
                style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, segment === "pricing" && 'activeLink')}
            >
                Pricing
            </Link>
            <Link
                href={{ pathname: '/host/vans/[id]/photos', params }}
                style={tw.style(`p-2 landscape:text-base text-[15px] font-raleway_semi text-[#4d4d4d]`, segment === "photos" && 'activeLink')}
            >
                Photos
            </Link>
        </View>
    )
}