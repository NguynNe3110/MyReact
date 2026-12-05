import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import useSWRMutation from "swr/mutation";
import Toast from "react-native-toast-message";
import { useAppContext } from "../../../../context/app.context";
import { loginApi, resendCodeApi } from "../../../../utils/api/api";
import StorageService, { StorageKeys } from "../../../../utils/storage/storage";

const useLogin = () => {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const { setUser } = useAppContext();

    const { trigger, isMutating } = useSWRMutation(
        'auth/login',
        async (_key, { arg }: { arg: any }) => {
            return await loginApi(arg);
        },
        {
            onSuccess(data) {
                if (data && data.data) {
                    const { token, user } = data.data;
                    StorageService.setItem(StorageKeys.ACCESS_TOKEN, token);
                    setUser(user);
                    Toast.show({ type: 'success', text1: 'Đăng nhập thành công!' });
                    // navigation.replace('(tabs)');
                }
            },
            onError(error: any) {
                console.log("Login Error:", error);
                const data = error.response?.data;
                const email = error?.config?.data ? JSON.parse(error.config.data).email : "";

                if (data && data.isNotActive) {
                    Toast.show({ type: 'info', text1: 'Tài khoản chưa kích hoạt', text2: 'Đang chuyển đến trang xác thực...' });
                    try {
                        // We can try to resend code here, but keep in mind this is a side effect.
                        // Often it's better to let the verify screen handle resend or do it here.
                        // Original code did it here.
                        if (email) resendCodeApi({ email });
                    } catch (e) { }

                    if (email) {
                        navigation.navigate('verify', { email: email });
                    }
                    return;
                }
                Toast.show({ type: 'error', text1: 'Đăng nhập thất bại', text2: data?.message || 'Email hoặc mật khẩu không đúng.' });
            }
        }
    );

    const handleLogin = async (values: { email: string, password: string }) => {
        // We pass values as the argument to the mutation
        await trigger(values);
    };

    return {
        handleLogin,
        loading: isMutating
    };
};

export default useLogin;
