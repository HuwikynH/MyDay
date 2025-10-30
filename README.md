# MyDay - Ứng dụng quản lý lịch làm việc cá nhân

MyDay là một ứng dụng di động (React Native + Expo) giúp bạn tổ chức lịch làm việc, phân bổ thời gian tập trung và theo dõi các hoạt động cá nhân trong ngày.

## Tính năng chính

- **Bảng điều khiển tổng quan**: hiển thị số lượng lịch, sự kiện sắp diễn ra và tổng thời gian tập trung.
- **Quản lý lịch trình**: tạo, chỉnh sửa, hoàn thành hoặc xóa các sự kiện chỉ với một vài thao tác.
- **Nhóm theo ngày**: các sự kiện được sắp xếp và nhóm theo ngày giúp bạn dễ dàng theo dõi.
- **Lưu trữ cục bộ**: dữ liệu được lưu trong `AsyncStorage`, đảm bảo tồn tại sau khi đóng ứng dụng.

## Công nghệ sử dụng

- [Expo](https://expo.dev/) để khởi tạo và chạy ứng dụng React Native mà không cần cấu hình native phức tạp.
- React Native 0.74 (sử dụng React 18) cho phần giao diện người dùng.
- `@react-native-async-storage/async-storage` để lưu trữ dữ liệu cục bộ.
- `date-fns` cho các thao tác xử lý ngày giờ.

## Bắt đầu

1. **Chuẩn bị môi trường**
   - Cài đặt [Node.js](https://nodejs.org/) phiên bản LTS (khuyến nghị Node 18).
   - Cài đặt ứng dụng Expo Go trên điện thoại (iOS/Android) hoặc chuẩn bị trình giả lập Android/iOS.
   - (Tùy chọn) Cài đặt Expo CLI toàn cục: `npm install -g expo-cli`.

2. **Cài đặt phụ thuộc dự án**

```bash
npm install
```

3. **Khởi chạy ứng dụng với Expo**

```bash
npm run start
```

4. **Xem ứng dụng đang chạy**
   - Trên thiết bị di động: quét mã QR trong Terminal/Expo DevTools bằng ứng dụng Expo Go.
   - Trên giả lập Android: nhấn phím `a` trong Terminal để mở trên Android Emulator (đã cài đặt trước qua Android Studio).
   - Trên trình duyệt: nhấn `w` để chạy phiên bản web thử nghiệm.

## Cấu trúc thư mục

```
├── App.js
├── app.json
├── assets
│   └── README.md
├── package.json
├── src
│   ├── components
│   │   ├── EventCard.js
│   │   ├── EventForm.js
│   │   └── MetricCard.js
│   ├── context
│   │   └── ScheduleContext.js
│   ├── hooks
│   │   └── useSchedule.js
│   ├── screens
│   │   └── DashboardScreen.js
│   └── utils
│       └── schedule.js
```

## Kiến trúc & mở rộng

- `ScheduleContext` và hook `useSchedule` cung cấp trạng thái tập trung cho toàn bộ ứng dụng.
- Các hàm tiện ích trong `src/utils/schedule.js` giúp quản lý dữ liệu sự kiện và format thời gian.
- Có thể tích hợp thêm đồng bộ hóa đám mây hoặc lịch ngoài (Google, Outlook) bằng cách mở rộng hook `useSchedule`.

## Kiểm thử

- Sử dụng ESLint để đảm bảo chất lượng mã nguồn:

```bash
npm run lint
```

## Giấy phép

Dự án được cung cấp cho mục đích học tập và thử nghiệm.
