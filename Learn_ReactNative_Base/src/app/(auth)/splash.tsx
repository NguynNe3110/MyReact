import React from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import logoSplah from '../../assets/images/splash.png';

const SplashScreen = () => {
    return (
        <LinearGradient
            colors={['#dafbe1', '#fdfdfd']}
            style={styles.container}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
        >
            <View style={styles.centerContainer}>
                <Image
                    source={logoSplah}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.bottomContainer}>
                <ActivityIndicator size="large" color="#4CAF50" />
                <Text style={styles.loadingText}>Đang tải...</Text>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between', // Để đẩy loading xuống dưới, logo ở giữa
        alignItems: 'center',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50, // Đẩy xuống xíu để cân đối
    },
    logo: {
        width: 300,
        height: 300,
        marginBottom: 5,
    },

    bottomContainer: {
        marginBottom: 60, // Cách đáy màn hình 60px
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#4CAF50', // Màu xanh lá
        fontSize: 14,
        fontWeight: '500',
    }
});

export default SplashScreen;