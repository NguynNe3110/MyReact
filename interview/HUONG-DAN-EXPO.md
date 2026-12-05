# Bắt đầu với React Native / Expo

Mặc định Windows: Node 22.23.3 và Java 21.0.9. Không cần thư mục `.tools` trong mỗi project, không cần script kích hoạt hay terminal riêng.
Node 22 dùng chung ở `D:\AppData\Program_Coding\nodejs22`; JDK 21 ở `C:\Program Files\Java\jdk-21`.

Sau khi đổi PATH, đóng rồi mở lại VS Code và terminal. Nếu vẫn nhận Node cũ, đăng xuất Windows rồi đăng nhập lại.

## Tạo ứng dụng đầu tiên

Mở terminal bình thường tại nơi muốn lưu project:

```powershell
node --version
java -version
npx.cmd create-expo-app@latest MyFirstApp
cd MyFirstApp
npx.cmd expo start
```

Node phải là 22.x, Java phải là 21.x. Trong PowerShell, `.cmd` gọi trực tiếp npm/npx mà không phụ thuộc quyền chạy script.
Template mặc định có TypeScript và Expo Router. Mở thư mục MyFirstApp bằng VS Code, sửa màn hình trong `src/app` hoặc `app` tùy template. Lưu file để thấy Fast Refresh.

Nếu muốn một màn hình trống, chưa có navigation:

```powershell
npx.cmd create-expo-app@latest MySimpleApp --template blank-typescript
cd MySimpleApp
npx.cmd expo start
```

Sửa `App.tsx` trong template blank-typescript.

Để thử ngay trong thư mục này, trước lệnh tạo app chạy `cd D:\AppData\Code\ReactNative`. Khi quay lại dự án đã tạo, chỉ cần `cd MySimpleApp` rồi `npx.cmd expo start`; không tạo lại project.

## Chạy trên Android

- Máy ảo: Android Studio → Device Manager → chạy Pixel_3. Trong terminal Expo, nhấn `a`.
- Điện thoại: cài Expo Go, để điện thoại và máy tính cùng Wi-Fi, quét QR bằng Expo Go.
- Nếu LAN không kết nối được, thử `npx.cmd expo start --tunnel`; CLI có thể yêu cầu cài thêm gói tunnel.
- Nếu dùng `--localhost` và gặp lỗi kết nối IPv6, chạy `$env:NODE_OPTIONS='--dns-result-order=ipv4first'` trong terminal rồi khởi động Expo lại.
- Dừng server bằng Ctrl+C.

Expo Go chạy JavaScript/TypeScript trong ứng dụng có sẵn, nên bước này không build APK của riêng bạn. Khi cần APK hoặc code Kotlin, dùng development build bên dưới.

## Ví dụ một màn hình tương tác

Trong dự án blank-typescript, thay App.tsx bằng:

```tsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ứng dụng đầu tiên của tôi</Text>
      <Text>Bạn đã nhấn {count} lần</Text>
      <Button title="Nhấn thử" onPress={() => setCount(value => value + 1)} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
});
```

## Thêm thư viện và kiểm tra

```powershell
npx.cmd expo install ten-thu-vien
npx.cmd expo-doctor
npx.cmd tsc --noEmit
```

Không cài global expo-cli hoặc react-native-cli cũ. Expo Go không cần Java; Java 21 dùng khi build Android tại máy.

## Khi cần Kotlin hoặc thư viện native riêng

```powershell
npx.cmd expo install expo-dev-client
npx.cmd expo run:android
```

Sau lần build đầu, chạy `npx.cmd expo start --dev-client` để làm việc hằng ngày. Thay đổi code/dependency native cần build lại.
Không chạy `expo prebuild --clean` tùy tiện nếu đã sửa trực tiếp Android vì nó tái tạo thư mục native.
Windows build Android tại máy. Build iOS tại máy cần macOS/Xcode hoặc dùng EAS Build trên cloud.

## Tài liệu

- https://docs.expo.dev/get-started/create-a-project/
- https://docs.expo.dev/develop/development-builds/introduction/
