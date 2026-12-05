import { APP_COLOR } from '../../utils/constants/constant';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { forwardRef, useState } from "react";
import { KeyboardTypeOptions, ReturnKeyTypeOptions, StyleProp, StyleSheet, Text, TextInput, View, ViewStyle } from "react-native";

interface IProps {
    title?: string;
    keyboardType?: KeyboardTypeOptions;
    secureTextEntry?: boolean;
    value: any;
    setValue?: (v: any) => void;
    onChangeText?: any;
    onBlur?: any;
    error?: any;
    touched?: any;
    editable?: any;
    placeholder?: string;
    multiline?: boolean;
    numberOfLines?: number;
    style?: StyleProp<ViewStyle>;
    returnKeyType?: ReturnKeyTypeOptions;
    onSubmitEditing?: () => void;
    blurOnSubmit?: boolean;
    textColor?: string;
    leftIcon?: React.ReactNode; // <--- 1. Thêm props icon trái (ReactNode để truyền component Icon)
}

const ShareInput = forwardRef<TextInput, IProps>((props, ref) => {
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isShowPassword, setIsShowPassword] = useState<boolean>(false);

    const {
        title, keyboardType, secureTextEntry = false,
        value, setValue, onChangeText, onBlur,
        error, touched, editable = true, placeholder = "",
        multiline = false, numberOfLines, returnKeyType,
        onSubmitEditing, blurOnSubmit, textColor = APP_COLOR.BLACK,
        leftIcon
    } = props;

    return (
        <View style={styles.inputGroup}>
            {title && (
                <Text style={[
                    styles.label,
                    { color: textColor }
                ]}>
                    {title}
                </Text>
            )}

            <View style={[
                styles.inputContainer,
                isFocused && styles.inputContainerFocused, // Đổi màu border khi focus
                multiline && { height: 100, alignItems: 'flex-start' }, // Xử lý multiline
            ]}>

                {leftIcon && (
                    <View style={styles.leftIconContainer}>
                        {leftIcon}
                    </View>
                )}

                <TextInput
                    ref={ref}
                    editable={editable}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(e) => {
                        if (onBlur) onBlur(e);
                        setIsFocused(false);
                    }}
                    keyboardType={keyboardType}
                    placeholder={placeholder}
                    placeholderTextColor="#9CA3AF"
                    style={[
                        styles.input,
                        multiline && { textAlignVertical: 'top', paddingTop: 12 }
                    ]}
                    secureTextEntry={secureTextEntry && !isShowPassword}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    returnKeyType={returnKeyType}
                    onSubmitEditing={onSubmitEditing}
                    blurOnSubmit={blurOnSubmit}
                />

                {secureTextEntry && (
                    <Ionicons
                        style={styles.eye}
                        name={isShowPassword ? "eye-outline" : "eye-off-outline"}
                        size={20}
                        color={"#6B7280"}
                        onPress={() => setIsShowPassword(!isShowPassword)}
                    />
                )}
            </View>

            {error && touched && <Text style={styles.errorText}>{error}</Text>}
        </View>
    )
});

const styles = StyleSheet.create({
    inputGroup: {
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        marginBottom: 8,
        paddingHorizontal: 3,
        // fontWeight: '500',
    },
    // Container bao bọc cả icon và input
    inputContainer: {
        flexDirection: 'row', // Sắp xếp ngang
        alignItems: 'center', // Căn giữa dọc
        borderWidth: 1,       // Viền chuyển sang đây
        borderColor: '#E5E7EB',
        borderRadius: 12,     // Bo góc chuyển sang đây
        backgroundColor: APP_COLOR.WHITE,
        paddingHorizontal: 12,
        height: 50, // Chiều cao cố định cho đẹp (trừ multiline)
    },
    inputContainerFocused: {
        borderColor: "#4CAF50", // Màu border khi focus
        borderWidth: 1.5,
    },
    // Phần chứa icon trái
    leftIconContainer: {
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Input thật sự
    input: {
        flex: 1, // Chiếm hết khoảng trống còn lại
        fontSize: 14,
        color: APP_COLOR.BLACK,
        height: '100%', // Full chiều cao của container
        paddingVertical: 0, // Reset padding mặc định của Android để căn giữa chuẩn hơn
    },
    eye: {
        marginLeft: 10, // Cách text ra một chút
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 5,
        marginLeft: 4,
    }
})

export default ShareInput;