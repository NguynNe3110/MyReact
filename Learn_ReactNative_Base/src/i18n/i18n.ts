import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

import vi from './locales/vi.json';
import en from './locales/en.json';

const RESOURCES = {
    vi: { translation: vi },
    en: { translation: en },
};

const LANGUAGE_DETECTOR = {
    type: 'languageDetector' as const,
    async: true,
    detect: async (callback: (lang: string) => void) => {
        try {
            const savedLanguage = await AsyncStorage.getItem('user-language');
            if (savedLanguage) {
                callback(savedLanguage);
                return;
            }
            callback('vi');
        } catch (error) {
            console.log('Error reading language', error);
            callback('vi');
        }
    },
    init: () => { },
    cacheUserLanguage: async (language: string) => {
        try {
            await AsyncStorage.setItem('user-language', language);
        } catch (error) {
            console.log('Error saving language', error);
        }
    },
};

i18n
    .use(LANGUAGE_DETECTOR)
    .use(initReactI18next)
    .init({
        // SỬA Ở ĐÂY: Đổi v3 thành v4 hoặc xóa dòng này đi (mặc định là v4)
        compatibilityJSON: 'v4',
        resources: RESOURCES,
        fallbackLng: 'vi',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false // Thêm dòng này để tránh lỗi suspense trên Android nếu có
        }
    });

export default i18n;