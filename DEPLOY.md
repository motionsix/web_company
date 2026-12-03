# คู่มือ Deploy เว็บ motionsixstudio.com

## ตั้งค่าครั้งแรก (ทำครั้งเดียว)

เปิดไฟล์ `.env` แล้วกรอกรหัสผ่าน FTP ให้ครบ:

```
FTP_HOST=motionsixstudio.com
FTP_USER=your_ftp_username_here
FTP_PASSWORD=ใส่รหัสผ่าน FTP ตรงนี้
FTP_REMOTE_DIR=/httpdocs
FTP_SECURE=true
FTP_PORT=21
```

ดูรหัสผ่านได้จาก Plesk → Dashboard → **Connection Info**
ถ้าจำไม่ได้ ให้กด **Change Password** ตั้งใหม่ได้เลย

---

## คำสั่งที่ใช้บ่อย

| คำสั่ง | ใช้ตอนไหน |
|---|---|
| `npm run deploy` | **ใช้ปกติ** — build + อัปโหลดเฉพาะไฟล์ที่เปลี่ยน |
| `npm run deploy:clean` | ล้างของเก่าใน `/httpdocs` ทิ้งทั้งหมด แล้วอัปใหม่ (ใช้ครั้งแรก หรือถ้ามีขยะเก่าค้าง) |
| `npm run deploy:only` | อัปโหลด `dist/` ที่ build ไว้แล้ว โดยไม่ build ใหม่ |

---

## ขั้นตอนใช้งานประจำวัน

1. แก้โค้ดในโปรเจกต์ตามปกติ
2. เปิด terminal ที่โฟลเดอร์ `webcom-site`
3. รัน:

   ```bash
   npm run deploy
   ```

4. เสร็จแล้ว เปิด https://www.motionsixstudio.com เช็คได้เลย

---

## ครั้งแรกใช้อะไร?

แนะนำใช้ `deploy:clean` เพื่อล้างไฟล์เก่าที่เคยลากใส่ไว้ใน `/httpdocs` ให้หมดก่อน:

```bash
npm run deploy:clean
```

หลังจากนั้นครั้งต่อไปใช้ `npm run deploy` เฉย ๆ ก็พอ (เร็วกว่ามาก เพราะอัปเฉพาะไฟล์ที่เปลี่ยน)

---

## ถ้ามีปัญหา

- **Error: Missing FTP_HOST / FTP_USER / FTP_PASSWORD** → ยังไม่ได้กรอก `.env` ให้ครบ
- **Error: connection refused / timeout** → เช็คว่า `FTP_HOST` ถูกต้อง หรือลองเปลี่ยน `FTP_SECURE=false` (บาง host ไม่รองรับ FTPS)
- **Error: 530 Login incorrect** → รหัสผ่านผิด ให้ตั้งใหม่ใน Plesk
- **เว็บไม่อัปเดต** → เคลียร์ cache browser (Ctrl+Shift+R) หรือลอง `npm run deploy:clean` อัปใหม่ทั้งหมด
