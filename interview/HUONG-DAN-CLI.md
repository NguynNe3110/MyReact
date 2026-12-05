# Thực hành React Native CLI trên Windows / Android

Máy đã đặt Node 22.23.3 và Java 21.0.9 mặc định. Android Studio, SDK và Pixel_3 có sẵn.
Không cần thư mục công cụ trong mỗi project hay script kích hoạt.
Đóng rồi mở lại VS Code/terminal sau khi đổi PATH. Nếu vẫn nhận Node cũ, đăng xuất Windows rồi đăng nhập lại.

## 1. Kiểm tra trong terminal bình thường

```powershell
node --version
npm.cmd --version
java -version
$env:JAVA_HOME
$env:ANDROID_HOME
```

Node phải là 22.x, Java là 21.x. JAVA_HOME trỏ đến `C:\Program Files\Java\jdk-21`.
ANDROID_HOME trỏ đến `C:\Users\ASUS\AppData\Local\Android\Sdk`.
`.cmd` giúp gọi npm/npx trực tiếp trong PowerShell.

## 2. Tạo project

```powershell
cd D:\AppData\Code\ReactNative
npx.cmd @react-native-community/cli@latest init MyCliApp
cd MyCliApp
code .
```

Dùng tên chữ/số như MyCliApp, tránh dấu cách và dấu tiếng Việt.
CLI tạo project TypeScript cùng thư mục `android` và `ios`, rồi cài dependency. Nếu hỏi package manager, chọn npm.
Không cài global react-native-cli cũ và không dùng lệnh init cũ từ các bài hướng dẫn trước đây.

Các file chính:

| File/thư mục | Mục đích |
| --- | --- |
| App.tsx | Màn hình bắt đầu của app |
| index.js | Đăng ký ứng dụng |
| package.json | Dependency và lệnh npm |
| android | Kotlin, Gradle, cấu hình Android |
| ios | Cấu hình native iOS |

## 3. Chạy máy ảo

Mở Android Studio → Device Manager → bấm Run cạnh Pixel_3.
Kiểm tra terminal:

```powershell
adb devices
```

Phải có `emulator-5554` hoặc tương tự, trạng thái `device`. Nếu `offline`, chờ máy ảo khởi động xong.

## 4. Chạy app bằng hai terminal

Terminal thứ nhất, trong thư mục MyCliApp:

```powershell
npm.cmd start
```

Giữ terminal này để Metro phục vụ code JavaScript/TypeScript.

Terminal thứ hai:

```powershell
cd D:\AppData\Code\ReactNative\MyCliApp
npm.cmd run android
```

Lệnh Android build APK bằng Gradle, cài lên máy ảo rồi mở app. Lần đầu có thể tải SDK/NDK và dependency mất vài phút.
Không cần mở thư mục android trong Android Studio để build; Android Studio chủ yếu dùng quản lý SDK/máy ảo.

## 5. Sửa code và xem thay đổi

Thay nội dung App.tsx bằng ví dụ:

```tsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Xin chào React Native CLI</Text>
      <Text>Bạn đã nhấn {count} lần</Text>
      <Button title="Nhấn thử" onPress={() => setCount(value => value + 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
```

Lưu file để xem Fast Refresh. Sửa TypeScript thường không cần build lại; sửa Kotlin/Gradle hoặc thêm dependency native cần chạy lại `npm.cmd run android`.
Ctrl+C để dừng Metro.

Lần sau chỉ cần mở máy ảo, chạy npm start và npm run android trong project hiện có.

## Nếu gặp lỗi

- Không tìm thấy SDK: kiểm tra ANDROID_HOME rồi mở terminal mới.
- Thiếu SDK/NDK hoặc chưa chấp nhận license: mở SDK Manager trong Android Studio, cài đúng phiên bản được lỗi yêu cầu và chấp nhận license.
- Máy ảo không kết nối Metro: chạy `adb reverse tcp:8081 tcp:8081`, rồi tải lại app. Nếu Metro nghe IPv6, đặt `$env:NODE_OPTIONS='--dns-result-order=ipv4first'` trước `npm.cmd start`.
- Cổng 8081 đang dùng: dừng server Expo/Metro của project khác trước khi chạy CLI.
- Lỗi Java/Gradle: ghi lại lỗi cùng `java -version` và `android\gradle\wrapper\gradle-wrapper.properties`; không tự đổi nhiều phiên bản một lúc. Mặc định Java 21 được giữ theo lựa chọn của bạn.
- Kiểm tra môi trường: `npx.cmd react-native doctor` trong project.

## So sánh với Expo khi thực hành

| | Expo Go | React Native CLI |
| --- | --- | --- |
| Tạo project | create-expo-app | Community CLI init |
| Chạy code | expo start → nhấn a | npm start + npm run android |
| APK lần đầu | Dùng Expo Go có sẵn | Build APK riêng ngay |
| Chỗ bắt đầu sửa | App.tsx với blank-typescript | App.tsx |
| Kotlin/Gradle | Tạo native project khi cần | Có android ngay |

Thử Expo trong MySimpleApp và CLI trong MyCliApp để giữ hai quy trình dễ phân biệt.
Windows dùng build Android. Build iOS tại máy cần macOS và Xcode.

## Nguồn chính thức

- https://github.com/react-native-community/cli#creating-a-new-react-native-project
- https://reactnative.dev/docs/set-up-your-environment
- https://reactnative.dev/docs/running-on-device
