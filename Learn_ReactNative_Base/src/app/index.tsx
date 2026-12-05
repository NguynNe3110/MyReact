import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import StorageService, { StorageKeys } from "../utils/storage/storage";
import { getProfileApi } from "../utils/api/api";
import { useAppContext } from "../context/app.context";
import { useEffect, useState } from "react";
import SplashScreen from "./(auth)/splash";

const RootPage = () => {
    const { setUser } = useAppContext();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const [isShowSplash, setIsShowSplash] = useState(true);

    const checkAuth = async () => {
        try {
            await new Promise(resolve => setTimeout(() => resolve(true), 2000));
            const token = await StorageService.getItem(StorageKeys.ACCESS_TOKEN);
            if (!token) {
                navigation.replace("login");
                return;
            }

            // Có token -> Gọi API check profile
            const res = await getProfileApi();

            if (res && res.data) {
                setUser(res.data);
                navigation.replace('(tabs)');
            } else {
                // Token hết hạn hoặc không hợp lệ -> Xóa và về Login
                await StorageService.removeItem(StorageKeys.ACCESS_TOKEN);
                navigation.replace("login");
            }
        } catch (e) {
            await StorageService.removeItem(StorageKeys.ACCESS_TOKEN);
            navigation.replace("login");
        }
        finally {
            setIsShowSplash(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    if (isShowSplash) {
        return <SplashScreen />;
    }

    return null;
};

export default RootPage;