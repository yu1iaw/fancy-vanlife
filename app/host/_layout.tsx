import { HostNavLinks } from "@/components/host/host-nav-links";
import { useAuth } from "@clerk/clerk-expo";
import { Redirect, Slot, usePathname } from "expo-router";
import { useEffect, useRef } from "react";


export default function HostLayout() {
    const pathname = usePathname();
    const callbackRef = useRef(pathname);
    const { isSignedIn } = useAuth();

    useEffect(() => {
        callbackRef.current = pathname;
    }, [pathname])

    if (isSignedIn === false) {
        return <Redirect
            href={{ pathname: '/(auth)/login', params: { callback: callbackRef.current } }} />
    }


    return (
        <>
            <HostNavLinks />
            <Slot />
        </>
    )
}