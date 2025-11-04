import Toast from "react-native-toast-message";


export function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export const showToastMessage = (message: string) => {
    return (
        Toast.show({
            type: "error",
            text1: message,
            text1Style: {
                fontFamily: 'Raleway_500Medium',
                fontSize: 15,
                fontWeight: 500,
                textAlign: "center"
            },
        })
    )
}