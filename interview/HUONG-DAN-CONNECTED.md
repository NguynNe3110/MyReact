# HƯỚNG DẪN KẾT NỐI VÀ CHẠY REACT NATIVE TRÊN THIẾT BỊ THẬT

---

## 1. Các lệnh thường dùng

| Lệnh                            | Ý nghĩa                                                               |
| :------------------------------ | :-------------------------------------------------------------------- |
| `adb devices`                   | Kiểm tra danh sách thiết bị đang kết nối (máy ảo / máy thật)          |
| `npm run android`               | Build APK, cài đặt và mở app lên thiết bị. Tự bật Metro nếu chưa chạy |
| `npm start`                     | Chỉ bật Metro Bundler (chạy ngầm để nạp code JavaScript/TypeScript)   |
| `adb reverse tcp:8081 tcp:8081` | Chuyển tiếp cổng Metro giữa máy tính và điện thoại (sửa lỗi màn đỏ)   |

> **Quy tắc Hot Reload:** Metro phải luôn chạy thì khi bấm `Ctrl + S` điện thoại mới tự cập nhật giao diện ngay lập tức.

---

## 2. KẾT NỐI BẰNG DÂY (CÁP USB) — Ổn định & Dễ nhất

### Bước 2: Bật Gỡ lỗi USB

1. Quay lại Cài đặt → **Hệ thống** (hoặc Cài đặt bổ sung) → **Tùy chọn nhà phát triển** (Developer options).
2. Bật công tắc **Gỡ lỗi USB** (USB debugging).
3. Cắm cáp kết nối điện thoại với máy tính.
4. Trên điện thoại, chọn chế độ USB là **Truyền tệp** (File Transfer / MTP).

### Bước 4: Kiểm tra kết nối từ máy tính

Mở PowerShell / Terminal gõ:

```powershell
adb devices
```

- **Thành công:** Hiện mã thiết bị kèm chữ `device`:
  ```text
  List of devices attached
  10CEAX1BGL001B8    device
  ```
- _Lưu ý trạng thái:_
  - `unauthorized`: Bạn chưa bấm **Đồng ý/Cho phép** trên màn hình điện thoại.
  - `offline`: Rút cáp cắm lại hoặc khởi động lại adb: `adb kill-server` rồi `adb start-server`.

### Bước 5: Chạy ứng dụng

```powershell
npm run android
```

> **Mẹo quan trọng khi dùng USB:**
> Nếu app mở lên bị màn hình đỏ báo lỗi kết nối tới Metro (`localhost:8081`):
> Chạy lệnh sau để máy tính và điện thoại thông cổng Metro với nhau:
>
> ```powershell
> adb reverse tcp:8081 tcp:8081
> ```

---

## 3. KẾT NỐI KHÔNG DÂY (WI-FI) — Tiện lợi, không vướng víu

> **Điều kiện bắt buộc:** Điện thoại và máy tính phải **bắt chung một mạng Wi-Fi** (hoặc bật điểm phát sóng Wi-Fi trên điện thoại cho laptop kết nối).

---

### Cách 3.1: Dành cho Android 11 trở lên (Không cần cắm cáp lần nào)

1. **Trên điện thoại:**
   - Vào **Cài đặt** → **Tùy chọn nhà phát triển**.
   - Bật **Gỡ lỗi không dây** (Wireless debugging).
   - Nhấn thẳng vào dòng **Gỡ lỗi không dây** → chọn **Ghép nối thiết bị bằng mã ghép nối** (Pair device with pairing code).
   - Trên màn hình sẽ hiện:
     - Địa chỉ IP & Cổng ghép nối (Ví dụ: `192.168.1.50:37123`).
     - Mã ghép nối Wi-Fi 6 số (Ví dụ: `482910`).

2. **Trên máy tính (PowerShell):**
   - Ghép nối bằng mã (thay đúng IP và Port trên điện thoại của bạn):
     ```powershell
     adb pair 192.168.1.50:37123
     ```
   - Nhập mã 6 số khi được hỏi. Nhận thông báo `Successfully paired...`.

3. **Kết nối thiết bị:**
   - Quay lại màn hình chính của _Gỡ lỗi không dây_, nhìn dòng **Địa chỉ IP và cổng** (Port này khác với port ghép nối ở trên).
   - Chạy lệnh kết nối:
     ```powershell
     adb connect 192.168.1.50:41255
     ```

4. **Kiểm tra và chạy app:**
   ```powershell
   adb devices
   npm run android
   ```

nhiều khi nó k nhận thì

> adb kill-server
> adb start-server

---

### Cách 3.2: Dành cho mọi phiên bản Android (Cắm cáp 5s để kích hoạt rồi rút ra)

Nếu điện thoại là Android 10 trở xuống hoặc không muốn nhập mã ghép nối:

1. **Cắm cáp USB** điện thoại vào máy tính (đảm bảo `adb devices` đã nhận `device`).
2. Mở Terminal gõ lệnh kích hoạt cổng kết nối mạng:
   ```powershell
   adb tcpip 5555
   ```
   _(Thông báo hiện: `restarting in TCP mode port: 5555`)_.
3. **Rút cáp USB ra**.
4. Vào Cài đặt trên điện thoại → Wi-Fi → bấm vào mạng đang kết nối để xem **địa chỉ IP** của điện thoại (Ví dụ: `192.168.1.15`).
5. Kết nối qua Wi-Fi bằng lệnh:
   ```powershell
   adb connect 192.168.1.15:5555
   ```
6. Kiểm tra lại:
   ```powershell
   adb devices
   # Kết quả: 192.168.1.15:5555    device
   ```
7. Chạy app bình thường:
   ```powershell
   npm run android
   ```

---

## 4. Xử lý Hot Reload / Metro khi chạy qua Wi-Fi

Khi chạy qua Wi-Fi, lệnh `adb reverse` đôi khi không có tác dụng như khi cắm cáp. Nếu mở app bị màn hình đỏ:

1. Cầm điện thoại lên và **lắc mạnh tay** (hoặc bấm 3 ngón tay) để mở **Dev Menu**.
2. Chọn **Settings** (Cài đặt).
3. Chọn mục **Debug server host & port for device**.
4. Nhập vào: `<Địa chỉ IP máy tính>:8081` (Ví dụ: `192.168.1.20:8081`).
   _(Để xem IP máy tính: mở PowerShell gõ `ipconfig`, tìm dòng `IPv4 Address`)_.
5. Quay lại app và bấm **Reload** (hoặc lắc máy bấm Reload). Từ giờ bạn sửa code `Ctrl + S` trên máy tính là app trên điện thoại cập nhật ngay lập tức!

phải chạy trong thư mục chứa scrcpy (open in terminal)

1. Chuẩn bị công cụ
   Tải Scrcpy: Truy cập GitHub của Genymobile/scrcpy, kéo xuống phần Windows và tải bản .zip (64-bit). Giải nén ra một thư mục trên máy tính.

Trên điện thoại (Android):

Vào Cài đặt > Thông tin điện thoại > Chạm 7 lần vào Số bản dựng (Build Number) để mở "Tùy chọn cho nhà phát triển".

Vào Tùy chọn cho nhà phát triển, bật Gỡ lỗi USB (USB Debugging).

Lưu ý: Một số máy (như Xiaomi) cần bật thêm "Gỡ lỗi USB (Cài đặt bảo mật)".

2. Cách kết nối KHÔNG DÂY (Wi-Fi)
   Để dùng không dây, bạn vẫn phải cắm cáp một lần duy nhất lúc đầu để máy tính "nhận diện" điện thoại qua giao thức TCP/IP.

Các bước thực hiện:

Kết nối điện thoại và máy tính vào cùng một mạng Wi-Fi (nên dùng băng tần 5GHz để giảm trễ).

Cắm cáp USB nối điện thoại với máy tính.

Mở thư mục Scrcpy đã giải nén trên máy tính. Click chuột phải vào chỗ trống, chọn "Open in Terminal" hoặc "Open Command Window here".

Gõ lệnh sau để kiểm tra kết nối cáp:
.\adb devices
(Nếu hiện mã thiết bị là OK).

Gõ lệnh để mở cổng kết nối không dây (mặc định là 5555):
.\adb tcpip 5555

Rút cáp USB ra.

Tìm địa chỉ IP của điện thoại (Vào Cài đặt Wi-Fi trên điện thoại > Thông tin mạng > Xem mục Địa chỉ IP, ví dụ: 192.168.1.10).

Quay lại máy tính, gõ lệnh kết nối:
adb connect 192.168.1.10:5555 (thay bằng IP máy bạn).

# Cuối cùng, gõ .\scrcpy và nhấn Enter. Màn hình điện thoại sẽ hiện lên máy tính!

. Dọn dẹp danh sách thiết bị (Reset ADB)
Bạn cần "đuổi" hết các kết nối lỗi đang chiếm chỗ. Hãy gõ lệnh này:
adb disconnect

Sau đó gõ lại:
adb devices
Lúc này danh sách chỉ được phép còn duy nhất một dòng có chữ device (kết nối bằng dây USB).
==================================================== 3. Quy trình "Kích hoạt lại" chuẩn
Đôi khi dịch vụ ADB trên điện thoại bị treo sau khi gõ adb tcpip 5555. Bạn hãy làm đúng thứ tự này:

Cắm cáp lại.

Gõ: adb usb (Để đưa về chế độ dây).

Gõ: adb tcpip 5555.

Rút cáp ra ngay lập tức.

Gõ: adb connect 192.168.1.10:5555.
Gõ: scrcpy
=====================================================
khi có nhiều thiết bị thì gõ
.\scrcpy -s tên_thiết_bị
