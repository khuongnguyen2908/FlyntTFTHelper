// Đội tự ghi (bài hướng dẫn người dùng lưu lại). Sửa tay được; Claude thêm bài mới khi người dùng dán bài.
// Web hiện ở đầu tab Đội hình mạnh (📒), Nhắm được như đội thường nhưng không có số liệu hạng.
// Skill tft-tu-van cũng đọc file này khi tư vấn.
//
// Mỗi bài:
//   id         chữ không dấu, không trùng
//   name       tên đội
//   source     nguồn bài (ghi nguồn, không chép ảnh của người khác lên repo)
//   added      ngày lưu
//   units      đội cuối (mã tướng trong data/set19/units.json)
//   carries    chủ lực (đồ gợi ý lấy theo số liệu tướng của MetaTFT)
//   tanks      tướng đỡ đòn cầm đồ (tuỳ chọn)
//   extraUnits tướng thêm / thay thế cuối trận
//   positions  ô đặt từng tướng: 1..28, hàng = floor((ô-1)/7) với 0 = hàng cuối, 3 = hàng đầu; cột = (ô-1) % 7
//   levelling  cách lên cấp (chữ ngắn)
//   steps      [{ title, lines: [...] }]
window.TFT_GUIDES = [
  {
    id: 'graves-ngoai-dao',
    name: 'Ngoại Đạo + Graves',
    source: 'Nâng Tầm TFT — "Lối chơi Graves cực lỗi"',
    added: '2026-11-21',
    units: ['DA_Zac19', 'DA_Pyke19', 'DA_Vi19', 'DA_Graves19', 'DA_Qiyana19', 'DA_Aurora19', 'DA_Taliyah19', 'DA_Samira19'],
    carries: ['DA_Graves19', 'DA_Pyke19'],
    tanks: ['DA_Zac19', 'DA_Aurora19'],
    extraUnits: ['DA_TwistedFate19', 'DA_Rell19', 'DA_Vladimir19'],
    positions: {
      DA_Zac19: 25,
      DA_Pyke19: 15, DA_Vi19: 16,
      DA_Graves19: 8, DA_Qiyana19: 10,
      DA_Aurora19: 1, DA_Taliyah19: 2, DA_Samira19: 7,
    },
    levelling: 'Cấp 7 rồi giữ ≥ 85 vàng · 4-1 mở Pyke',
    steps: [
      { title: 'Đầu game', lines: [
        'Giữ máu bằng Ashe + 3 Beach Pop → dễ mở khoá',
        'Hoặc 2 Dũng Sĩ + 2 Đồ Tể / 2 Ngoại Đạo → dễ ghép đồ',
      ] },
      { title: 'Mở khoá', lines: [
        'Pyke: cấp 7 + có 85 vàng',
        'Taliyah: đủ tướng 1 đến 5 vàng trong ô Beach Pop',
        'Zac: cấp 7 + 5 Beach Pop hoặc Dũng Sĩ',
      ] },
      { title: 'Cách mở hiệu quả', lines: [
        'Lên cấp 7 xong thì **không tiêu vàng**',
        '**4-1** mở Pyke',
        '**4-2** cho Pyke vào ô Beach Pop là đủ tướng 1–5 vàng → mở Taliyah',
      ] },
    ],
  },
];
