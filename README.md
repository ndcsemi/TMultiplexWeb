# TMultiplex – by nDcSemi

Dùng nhiều tài khoản **Telegram** trên một máy tính. Thanh bên trái để chọn tài khoản, bên phải là Telegram Web của tài khoản đó.
Mỗi tài khoản có phiên đăng nhập riêng nên không bị đăng xuất lẫn nhau.

## Chạy thử
```
npm install
npm start
```

## Build file cài đặt
```
npm run build
```
→ `dist\TMultiplex-Setup.exe`

## Tính năng
- Danh sách tài khoản: ảnh đại diện (tự chọn), tên, trạng thái đăng nhập, số tin chưa đọc
- Đăng nhập bằng mã QR hoặc số điện thoại (Telegram Web)
- Ctrl + 1…9 để chuyển tài khoản, kéo thả để sắp xếp, kéo đường ranh giới để đổi độ rộng, nút « để thu gọn
- Proxy riêng cho từng tài khoản (HTTP có/không mật khẩu, SOCKS5 không mật khẩu), có nút kiểm tra IP; mật khẩu proxy được mã hoá
- Bấm X → thu xuống khay hệ thống, vẫn nhận tin nhắn
- Xoá tài khoản → xoá sạch dữ liệu của tài khoản đó

## Dữ liệu
`%APPDATA%\TMultiplex` (Partitions\tg-..., proxies.json, avatars\)
