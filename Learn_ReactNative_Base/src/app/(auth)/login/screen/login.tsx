import { Formik } from "formik";
import { useRef } from "react";
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback,
    View,
    Image,
    TouchableOpacity
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from 'react-native-linear-gradient';
import useLogin from "../hooks/useLogin";
import { LoginSchema } from "../../../../utils/validate/validate.chema";
import ShareButton from "../../../../components/button/share.button";
import ShareInput from "../../../../components/input/share.input";
import img from "../../../../assets/images/img.png";
import ic_gg from "../../../../assets/images/google.png";
import ic_apple from "../../../../assets/images/apple.png";
import Feather from 'react-native-vector-icons/Feather'
import { APP_COLOR } from "../../../../utils/constants/constant";

const LoginPage = () => {
    const { handleLogin, loading } = useLogin();
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const passwordRef = useRef<TextInput>(null);

    return (
        <LinearGradient
            colors={['#dafbe1', '#ffffff']}
            style={styles.gradientContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.6 }}
        >
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={styles.keyboardAvoiding}
                >
                    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                            <View style={styles.headerContainer}>
                                <Image
                                    source={img}
                                    style={styles.logoImage}
                                    resizeMode="contain"
                                />
                            </View>

                            <Formik
                                validationSchema={LoginSchema}
                                initialValues={{ email: '', password: '' }}
                                onSubmit={handleLogin}
                            >
                                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                                    <View style={styles.formContainer}>
                                        <View style={styles.inputGroup}>
                                            <ShareInput
                                                title="Email"
                                                placeholder="example@email.com"
                                                leftIcon={<Feather name="mail" size={20} color={APP_COLOR.GREY} />}
                                                keyboardType="email-address"
                                                onChangeText={handleChange('email')}
                                                onBlur={handleBlur('email')}
                                                value={values.email}
                                                error={errors.email}
                                                touched={touched.email}
                                                editable={!loading}
                                                returnKeyType="next"
                                                onSubmitEditing={() => passwordRef.current?.focus()}
                                                blurOnSubmit={false}
                                            />

                                            <ShareInput
                                                title="Mật khẩu"
                                                ref={passwordRef}
                                                placeholder="••••••••"
                                                leftIcon={<Feather name="lock" size={20} color={APP_COLOR.GREY} />}
                                                secureTextEntry={true}
                                                onChangeText={handleChange('password')}
                                                onBlur={handleBlur('password')}
                                                value={values.password}
                                                error={errors.password}
                                                touched={touched.password}
                                                editable={!loading}
                                                returnKeyType="done"
                                                onSubmitEditing={handleSubmit as any}
                                            />
                                        </View>

                                        <Pressable
                                            onPress={() => !loading && navigation.navigate('requestPassword')}
                                            style={styles.forgotPassContainer}
                                        >
                                            <Text style={styles.forgotPassword}>Quên mật khẩu?</Text>
                                        </Pressable>

                                        <View style={styles.buttonContainer}>
                                            <ShareButton
                                                loading={loading}
                                                tittle="Đăng nhập"
                                                onPress={handleSubmit as any}
                                                backgroundColor="#4CAF50"
                                                textStyle={{ fontWeight: 'bold', fontSize: 16 }}
                                            />
                                        </View>

                                        <View style={styles.dividerContainer}>
                                            <View style={styles.line} />
                                            <Text style={styles.dividerText}>Hoặc đăng nhập với</Text>
                                            <View style={styles.line} />
                                        </View>

                                        <View style={styles.socialRow}>
                                            <TouchableOpacity style={styles.socialButton}>
                                                <Image source={ic_gg} style={styles.socialIcon} />
                                                <Text style={styles.socialText}>Google</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity style={styles.socialButton}>
                                                <Image source={ic_apple} style={styles.socialIcon} />
                                                <Text style={styles.socialText}>Apple</Text>
                                            </TouchableOpacity>
                                        </View>

                                        <View style={styles.footerContainer}>
                                            <Text style={{ color: '#6B7280' }}>Chưa có tài khoản? </Text>
                                            <Pressable onPress={() => !loading && navigation.navigate('signup')}>
                                                <Text style={styles.signUpText}>Đăng ký ngay</Text>
                                            </Pressable>
                                        </View>

                                    </View>
                                )}
                            </Formik>
                        </ScrollView>
                    </TouchableWithoutFeedback>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    keyboardAvoiding: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 20,
    },
    // Header
    headerContainer: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 30,
    },
    logoImage: {
        width: 500,
        height: 170,
        marginBottom: 16,
    },
    // Form Layout
    formContainer: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 16,
        gap: 10,
    },
    label: {
        fontSize: 14,
        color: '#1F2937',
        fontWeight: '500',
        marginBottom: 8, // Khoảng cách giữa Label và Input
        marginLeft: 4,
    },
    // Actions
    forgotPassContainer: {
        alignItems: 'flex-end',
        marginBottom: 24,
    },
    forgotPassword: {
        color: '#4CAF50', // Màu xanh lá
        fontWeight: 'bold',
        fontSize: 14,
    },
    buttonContainer: {
        marginBottom: 24,
    },
    // Social & Divider
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E7EB',
    },
    dividerText: {
        marginHorizontal: 10,
        color: '#6B7280',
        fontSize: 14,
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        width: '48%',
        height: 50,
    },
    socialIcon: {
        width: 24,
        height: 24,
        marginRight: 8,
    },
    socialText: {
        color: '#1F2937',
        fontWeight: '500',
    },
    // Footer
    footerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    signUpText: {
        color: '#4CAF50',
        fontWeight: 'bold',
    }
});

export default LoginPage;