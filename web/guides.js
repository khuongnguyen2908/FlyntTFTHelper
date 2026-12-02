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

  // ---- Em Chè ĐTCL — "TOP 10 đội hình meta đầu mùa 19" (YouTube eupL4DN7aR0), lưu 02/12/2026 ----
  {
    id: 'emche-jhin-thresh',
    name: 'Jhin + Thresh Cổ Điển',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 0:09)',
    added: '2026-12-02',
    units: ['DA_Thresh19', 'DA_Vladimir19', 'DA_Nasus19', 'DA_KSante19', 'DA_Galio19', 'DA_Lucian19', 'DA_Mel19', 'DA_Jhin19'],
    carries: ['DA_Jhin19'],
    tanks: ['DA_Thresh19'],
    extraUnits: ['DA_MissFortune19', 'DA_Smeech19'],
    positions: {
      DA_Thresh19: 25,
      DA_Vladimir19: 18,
      DA_Nasus19: 9, DA_KSante19: 10, DA_Galio19: 13,
      DA_Lucian19: 1, DA_Mel19: 4, DA_Jhin19: 7,
    },
    levelling: 'Có 2 Cổ Điển trước 2-3 · roll 4-1 / 4-2',
    steps: [
      { title: 'Đầu game', lines: [
        'Giữ máu bằng Renata + Nasus (2 **Cổ Điển**). Chậm nhất **2-3** phải có 2 Cổ Điển, không thì gần như bỏ bài',
      ] },
      { title: 'Mở khoá', lines: [
        'Thresh: địch bị Cổ Điển mê hoặc đủ 275 giây (clip nói 250, dữ liệu mới là 275). Mở trễ thì lỡ nhịp roll 4-1',
        'Vladimir (cấp 8): chỉ để **1 tướng** ở 2 hàng trên',
      ] },
      { title: 'Đồ', lines: [
        'Jhin: Vô Cực + Cung Xanh + **Song Kiếm** (mùa này cộng SMCK mọi nguồn, rất quan trọng). Không lắp Diệt Khổng Lồ',
        'Thresh: Thú Tượng + Vương Miện (mùa này tăng 20% hồi máu / lá chắn)',
        'Vladimir: Bùa Xanh + Quỷ Thư (mùa này nhiều tướng hồi máu)',
      ] },
      { title: 'Cấp 9', lines: [
        'Thêm Miss Fortune → đủ **9 hệ** → mở Smeech, rồi thay Miss Fortune bằng Smeech',
      ] },
    ],
  },
  {
    id: 'emche-aurora-locke',
    name: 'Aurora + Locke (Alistar, Pyke)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 3:32)',
    added: '2026-12-02',
    units: ['DA_Alistar19', 'DA_Pyke19', 'DA_Galio19', 'DA_Swain19', 'DA_Locke19', 'DA_Bard19', 'DA_Mel19', 'DA_Aurora19'],
    carries: ['DA_Aurora19', 'DA_Locke19', 'DA_Pyke19'],
    tanks: ['DA_Alistar19'],
    extraUnits: [],
    positions: {
      DA_Alistar19: 25, DA_Pyke19: 26,
      DA_Galio19: 8, DA_Swain19: 10, DA_Locke19: 12,
      DA_Bard19: 1, DA_Mel19: 5, DA_Aurora19: 7,
    },
    levelling: 'Cấp 7 rồi giữ ≥ 85 vàng · cần lõi tiền',
    steps: [
      { title: 'Mở khoá', lines: [
        'Alistar (cấp 7): 1 Giáp Lưới trên Pháp Sư hoặc Xạ Thủ. Lắp ở vòng quái **3-7** là mở, khỏi đánh người',
        'Pyke (cấp 7): còn **≥ 85 vàng** sau giao tranh',
        'Đừng lên cấp 7 vội ở 3-5: còn 30–40 vàng thì khó gom lại 85. Giữ lãi tới 3-7',
        'Tốn nhiều vàng → **bắt buộc có lõi tiền**',
      ] },
      { title: 'Đồ', lines: [
        'Alistar: **Lời Thề Hộ Vệ** + Giáp Máu / Giáp Tâm Linh (≥ 450 máu thì Đồng Quê cho thêm 15% chống chịu)',
        'Aurora: Ngọn Giáo Shojin + 2 đồ sát thương (Găng Bảo Thạch, Bùa…)',
        'Pyke: Áo Choàng Bóng Tối · Locke: Bốc Đồ (dư đồ thì Găng Bảo Thạch / Áo Choàng)',
        'Mel: Trượng Hư Vô + Quỷ Thư',
      ] },
      { title: 'Xếp bài', lines: [
        'Alistar choáng 3 ô: đặt **trước mặt chủ lực địch**',
        'Locke ô thứ 3, cùng phía chủ lực địch (chiêu lướt xuống đánh hàng sau)',
      ] },
    ],
  },
  {
    id: 'emche-jinx-jazz',
    name: 'Jinx Jazz (9 hệ cấp 8)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 7:24)',
    added: '2026-12-02',
    units: ['DA_Annie19', 'DA_Braum19', 'DA_Galio19', 'DA_Shyvana19', 'DA_Lucian19', 'DA_Mel19', 'DA_Yuumi19', 'DA_Jinx19'],
    carries: ['DA_Jinx19', 'DA_Yuumi19'],
    tanks: ['DA_Shyvana19'],
    extraUnits: ['DA_Smeech19', 'DA_Yone19'],
    positions: {
      DA_Annie19: 23, DA_Braum19: 24, DA_Galio19: 25, DA_Shyvana19: 26,
      DA_Lucian19: 1, DA_Mel19: 3, DA_Yuumi19: 5, DA_Jinx19: 7,
    },
    levelling: 'Cấp 7 ở 3-5 → mở Jinx 3-6 · cấp 8 đủ 9 hệ',
    steps: [
      { title: 'Mở khoá', lines: [
        'Jinx (cấp 7): **3 đồ trên 1 tướng Ionic Spark hoặc Hitmaker**. Đầu game dồn 3 đồ cho Yunara',
        'Lên cấp 7 ở **3-5**, 3-6 có Jinx rồi chuyển đồ sang',
      ] },
      { title: 'Đồ', lines: [
        'Jinx: **bắt buộc Cuồng Đao** + Vô Cực + Cung Xanh',
        'Yuumi: Bùa Xanh + Găng Bảo Thạch + Chùy (con nào lên 2★ trước thì cầm đồ chủ lực; cùng 2★ thì ưu tiên Yuumi)',
        'Shyvana: Giáp Máu + Giáp Tâm Linh (tốt hơn Vương Miện)',
        'Mel: đồ hiệu ứng',
      ] },
      { title: 'Cấp 9 / 10', lines: [
        'Cấp 8 đã đủ 9 hệ → cấp 9 có **Smeech** ngay; cho Smeech cầm đồ rơi (Bốc Đồ, Quyền Năng, Huyết Kiếm)',
        'Cấp 10: thêm Yone → 11 hệ',
        'Nên có lõi tiền (nhiều tướng 4 vàng); lõi chiến đấu cũng được',
      ] },
    ],
  },
  {
    id: 'emche-graves-dung-si',
    name: 'Graves Dũng Sĩ (Pentakill)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 9:24)',
    added: '2026-12-02',
    units: ['DA_Yorick19', 'DA_Zac19', 'DA_Graves19', 'DA_Olaf19', 'DA_Locke19', 'DA_Pyke19', 'DA_Taric19', 'DA_Kayle19'],
    carries: ['DA_Graves19', 'DA_Kayle19'],
    tanks: ['DA_Zac19'],
    extraUnits: ['DA_Vayne19', 'DA_Gnar19', 'DA_TwistedFate19'],
    positions: {
      DA_Yorick19: 23, DA_Zac19: 27, DA_Graves19: 28,
      DA_Olaf19: 15, DA_Locke19: 19, DA_Pyke19: 21,
      DA_Taric19: 8, DA_Kayle19: 14,
    },
    levelling: 'Cấp 7 rồi giữ ≥ 85 vàng · mạnh nhất ở cấp 8',
    steps: [
      { title: 'Mở khoá', lines: [
        'Zac (cấp 7): 5 tướng **Beach Pop hoặc Dũng Sĩ** khác nhau (giữ máu bằng Taric, Yorick…)',
        'Pyke (cấp 7): còn ≥ 85 vàng sau giao tranh → nên có lõi tiền',
        'Kayle (cấp 7): 4 tướng **Pentakill hoặc Tốc Kích** khác nhau',
      ] },
      { title: 'Hai kiểu', lines: [
        'Kayle + Locke: Kayle cầm đồ phép (Mũ Phù Thủy, Quỷ Thư, Bùa Đỏ — bài thiếu giảm hồi máu), Locke cầm Bốc Đồ',
        'Hoặc **Vayne + Gnar**: Vayne (cấp 7) cần 5 cấp sao Rock hoặc Xạ Thuật Sư khác nhau; Vayne cầm Cung Xanh, Graves cầm Song Kiếm',
      ] },
      { title: 'Ghi chú', lines: [
        'Mạnh ở cấp 8 nhưng trần thấp: cấp 9 thêm TF (3 Xạ Thuật Sư) cũng chỉ khoảng top 3',
        'Kiểu này dễ chơi hơn; kiểu Taliyah 9 hệ trần cao hơn',
      ] },
    ],
  },
  {
    id: 'emche-graves-taliyah',
    name: 'Graves Taliyah (9 hệ, Smeech)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 11:47)',
    added: '2026-12-02',
    units: ['DA_Swain19', 'DA_Zac19', 'DA_Smeech19', 'DA_Galio19', 'DA_Pyke19', 'DA_Graves19', 'DA_Olaf19', 'DA_Lucian19', 'DA_Taliyah19'],
    carries: ['DA_Graves19', 'DA_Smeech19'],
    tanks: ['DA_Zac19'],
    extraUnits: ['DA_Mel19'],
    positions: {
      DA_Swain19: 23, DA_Zac19: 27, DA_Smeech19: 28,
      DA_Galio19: 15, DA_Pyke19: 19, DA_Graves19: 21,
      DA_Olaf19: 8, DA_Lucian19: 13, DA_Taliyah19: 14,
    },
    levelling: 'Cấp 7 giữ vàng · 4-1 Pyke, 4-2 Taliyah · cấp 9 Smeech',
    steps: [
      { title: 'Mở khoá', lines: [
        'Zac như kiểu Dũng Sĩ; Pyke: **≥ 85 vàng** (thường mở ở vòng quái)',
        'Taliyah: đủ tướng **1 đến 5 vàng** trong ô Beach Pop. Có Pyke thì dễ đủ',
        'Thường: **4-1** nhận Pyke, **4-2** nhận Taliyah',
      ] },
      { title: 'Cấp 8 → 9', lines: [
        'Cấp 8: chưa có Smeech, Graves ở hàng đầu góc phải, Pyke hàng 2',
        'Cấp 9: thêm Mel (Pháp Sư + R&B) → **9 hệ** → mở Smeech, bỏ Mel cho Smeech vào',
        'Smeech 1★ cầm đồ rơi (Bốc Đồ…); 2★ thì ưu tiên đồ cho Smeech (Quyền Năng, Huyết Kiếm)',
      ] },
      { title: 'Đồ', lines: [
        'Taliyah: Quỷ Thư · Pyke: Áo Choàng Bóng Tối',
        'Khó mở khoá hơn kiểu Dũng Sĩ nhưng trần cao, cấp 9 có thể top 1',
      ] },
    ],
  },
  {
    id: 'emche-ahri-bien-dao',
    name: 'Ahri Biên Đạo',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 14:03)',
    added: '2026-12-02',
    units: ['DA_Leona19', 'DA_KSante19', 'DA_Swain19', 'DA_Galio19', 'DA_Garen19', 'DA_Smeech19', 'DA_Viego19', 'DA_Mel19', 'DA_19_Ahri'],
    carries: ['DA_19_Ahri', 'DA_Smeech19'],
    tanks: ['DA_Garen19', 'DA_Leona19'],
    extraUnits: ['DA_DrMundo19', 'DA_Nidalee19'],
    positions: {
      DA_Leona19: 23, DA_KSante19: 24, DA_Swain19: 25, DA_Galio19: 26, DA_Garen19: 27,
      DA_Smeech19: 21,
      DA_Viego19: 14,
      DA_Mel19: 1, DA_19_Ahri: 7,
    },
    levelling: 'Cấp 8 roll, không cần mở khoá · cấp 9 Smeech',
    steps: [
      { title: 'Cấp 8', lines: [
        '7 tướng cố định + 1 ô linh hoạt: thường **Viego** (3 Biên Đạo); có Nidalee thì Nidalee; có Mundo thì Mundo (Quản Lý)',
        'Không cần mở khoá ai, cứ lên cấp và roll',
      ] },
      { title: 'Cấp 9 / 10', lines: [
        'Thêm 1 tướng Jazz + 1 Quản Lý (vd Mundo) → **9 hệ** → mở Smeech',
        'Có Smeech thì thay vào, Viego vẫn giữ; cấp 10 thêm Mundo hoặc Nidalee',
      ] },
      { title: 'Đồ', lines: [
        'Ahri: **Mũ Phù Thủy** (K/DA và Biên Đạo không cho SMPT)',
        'Garen: Móng Vuốt Sterak (chiêu gây sát thương vật lý). Garen và Leona: con nào 2★ trước cầm đồ, cùng 2★ ưu tiên Garen',
        'Mel: 2 đồ hiệu ứng · Smeech: đồ rơi',
      ] },
    ],
  },
  {
    id: 'emche-exodia-zeri',
    name: 'Exodia Zeri',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 16:31)',
    added: '2026-12-02',
    units: ['DA_Jax19', 'DA_Smeech19', 'DA_Galio19', 'DA_Vi19', 'DA_Leona19', 'DA_DrMundo19', 'DA_Nunu19', 'DA_Bard19', 'DA_Zeri19'],
    carries: ['DA_Zeri19', 'DA_Smeech19'],
    tanks: ['DA_Leona19', 'DA_DrMundo19'],
    extraUnits: ['DA_Gragas19', 'DA_KSante19', 'DA_Sona19', 'DA_Rakan19'],
    positions: {
      DA_Jax19: 22, DA_Smeech19: 23, DA_Galio19: 24, DA_Vi19: 25, DA_Leona19: 26, DA_DrMundo19: 27,
      DA_Nunu19: 21,
      DA_Bard19: 1, DA_Zeri19: 7,
    },
    levelling: 'Cấp 8 (8 hệ) · cấp 9 mở Smeech',
    steps: [
      { title: 'Cấp 8 → 9', lines: [
        'Cấp 8 mới 8 hệ: **giữ 1 Gragas** (Dũng Sĩ + K/DA) hoặc thêm K\'Sante (Heartsteel) để đủ 9 hệ mở Smeech',
        'Chưa có Zeri thì để K\'Sante vào cho đủ hệ',
        'Có Smeech thì bỏ Gragas cho Smeech vào. Cấp 10: thêm tướng 7 vàng (Sona, Rakan) hoặc Gragas',
        'Chỉ có Smeech cần mở khoá: dồn sức mở, đừng mất máu quá nặng',
      ] },
      { title: 'Đồ', lines: [
        'Zeri: **bắt buộc Ngọn Giáo Shojin** (đã có Tốc Kích, ra chiêu nhiều lần)',
        'Tank: Leona trước; Mundo 2★ và đã cộng nhiều máu thì chuyển đồ sang Mundo (Thú Tượng + Giáp Tâm Linh)',
        'Nunu: đồ giảm hồi máu · Smeech: Huyết Kiếm, Quyền Năng, Sterak, Áo Choàng (ghép trước nếu chấp nhận mất máu lên 9)',
      ] },
    ],
  },
  {
    id: 'emche-ziggs-hyperpop',
    name: 'Ziggs Hyperpop (reroll)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 18:50)',
    added: '2026-12-02',
    units: ['DA_Kobuko19', 'DA_Swain19', 'DA_Ziggs19', 'DA_Seraphine19_Indie', 'DA_Lulu19', 'DA_Tristana19', 'DA_Teemo19'],
    carries: ['DA_Ziggs19', 'DA_Seraphine19_Indie'],
    tanks: ['DA_Kobuko19'],
    extraUnits: ['DA_Garen19'],
    positions: {
      DA_Kobuko19: 25,
      DA_Swain19: 17,
      DA_Ziggs19: 1, DA_Seraphine19_Indie: 2, DA_Lulu19: 3, DA_Tristana19: 4, DA_Teemo19: 7,
    },
    levelling: 'Cần Ziggs 2★ trước 2-1 · roll 2-3 (4 lần) · reroll cấp 5–6',
    steps: [
      { title: 'Điều kiện chơi', lines: [
        '**Phải có Ziggs 2★ ở 2-1**, không thì gần như không chơi được',
      ] },
      { title: 'Mở khoá (theo thứ tự)', lines: [
        'Kobuko: Ziggs 2★ cầm 1 đồ → mở ngay **2-1** (đừng quên!)',
        'Lulu: tướng Hyperpop tung chiêu 10 lần khi hệ kích hoạt (~2 vòng)',
        'Seraphine: **roll 4 lần trước vòng đi chợ giai đoạn 2** → thường roll ở 2-3, tiện bắt 3★',
        'Tristana: 5 lần hạ gục khi Hyperpop kích hoạt · Teemo: gom 900 Hype (tự có)',
      ] },
      { title: 'Đồ và lên cấp', lines: [
        'Kobuko: 2 Thú Tượng + Giáp Tâm Linh (đã có máu theo Hype) · Seraphine: đồ hiệu ứng',
        'Roll 3★ Ziggs, Kobuko, Seraphine; thêm Lulu hoặc Tristana 3★ nếu được (ưu tiên Lulu)',
        '4 tướng 3★ (tính cả Seraphine) → Seraphine thành siêu sao, chiêu mạnh hơn nhiều',
        'Cấp 6 thêm Swain (Hát Chính + Pháp Sư). Lên cấp thêm tank như Garen; **đừng thêm Ahri** (đã dư sát thương)',
      ] },
    ],
  },
  {
    id: 'emche-neeko-kda',
    name: 'Neeko K/DA (reroll)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 22:01)',
    added: '2026-12-02',
    units: ['DA_Gragas19', 'DA_Leona19', 'DA_Ekko19', 'DA_Lillia19', 'DA_Evelynn19', 'DA_Neeko19', 'DA_Seraphine19_Indie', 'DA_Kaisa19'],
    carries: ['DA_Neeko19'],
    tanks: ['DA_Gragas19'],
    extraUnits: [],
    positions: {
      DA_Gragas19: 24, DA_Leona19: 28,
      DA_Ekko19: 16, DA_Lillia19: 17, DA_Evelynn19: 21,
      DA_Neeko19: 1, DA_Seraphine19_Indie: 2, DA_Kaisa19: 7,
    },
    levelling: 'Roll cấp 5 (Neeko 3★) · cấp 6 (Seraphine, Gragas 3★)',
    steps: [
      { title: 'Khi nào chơi', lines: [
        'Có nhiều Neeko, có đồ phép, hoặc lõi tiền',
      ] },
      { title: 'Mở khoá', lines: [
        'Seraphine: **roll 4 lần trước vòng đi chợ giai đoạn 2**',
        'Evelynn: 3 tướng K/DA hoặc Ngoại Đạo khác nhau (lên cấp là tự có)',
      ] },
      { title: 'Cách chơi', lines: [
        'Cấp 5: Gragas, Lillia, Ekko, Seraphine, Neeko. **Đừng thua liên tục**: Neeko hạ gục được thì cộng vĩnh viễn 1% SMPT',
        'Roll cấp 5 lấy Neeko 3★, roll cấp 6 lấy Seraphine + Gragas 3★',
        'Thêm tướng K/DA cho lên mốc 15 (mốc 21 chỉ có khi có lõi). Có lõi K/DA thì roll luôn Kai\'Sa 3★, Evelynn 3★',
      ] },
      { title: 'Đồ', lines: [
        'Neeko: đồ sát thương (ưu tiên) · Seraphine: đồ hiệu ứng (vẫn gây nhiều sát thương)',
        'Tank: Gragas 3★ cầm 3 đồ đỡ đòn',
      ] },
    ],
  },
  {
    id: 'emche-renekton-loi',
    name: 'Renekton (lõi anh hùng)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 24:21)',
    added: '2026-12-02',
    units: ['DA_Zac19', 'DA_KSante19', 'DA_Galio19', 'DA_Renekton19', 'DA_Jax19', 'DA_Ashe19', 'DA_Bard19', 'DA_Vi19'],
    carries: ['DA_Renekton19'],
    tanks: ['DA_Zac19'],
    extraUnits: [],
    positions: {
      DA_Zac19: 25,
      DA_KSante19: 15, DA_Galio19: 16,
      DA_Renekton19: 8, DA_Jax19: 10,
      DA_Ashe19: 1, DA_Bard19: 2, DA_Vi19: 7,
    },
    levelling: 'Roll cấp 6 (Renekton, Ashe, Jax 3★) · cấp 7 mở Zac · cấp 8 Vi',
    steps: [
      { title: 'Khi nào chơi', lines: [
        'Lõi anh hùng **Renekton** + đầu game có Kiếm và Cung. Giữ máu rất tốt, dễ thắng chuỗi giai đoạn 2',
      ] },
      { title: 'Mở khoá', lines: [
        'Ashe: 1 tướng Beach Pop cầm 2 đồ → đưa Renekton 2 đồ là mở, làm được ngay **2-1**',
        'Zac (cấp 7): 5 tướng Beach Pop hoặc Dũng Sĩ khác nhau. Có thể để sẵn các tướng đó ở vòng quái rồi bán',
        'Roll cấp 6 rồi lên thẳng cấp 7 (chấp nhận thua 1 vòng) để mở Zac',
      ] },
      { title: 'Đồ và xếp bài', lines: [
        'Renekton: **full sát thương** (hơi đuối thì 1 Sterak)',
        'Ashe: đồ hiệu ứng (Cuồng Đao có thì tốt, không cũng được) · Zac: 3 đồ đỡ đòn',
        '**1 tank trâu đứng riêng hàng trên**: Renekton nằm nhận SMCK tới khi tank này xuống 60% máu mới nhảy vào',
        'Cấp 8 thêm Vi (đi chợ lấy hoặc lên thẳng 9). Bard để hack XP, không cần dùng chiêu sát thương',
      ] },
    ],
  },
  {
    id: 'emche-viego-xa-thuat-su',
    name: 'Viego + Draven (reroll)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 27:25)',
    added: '2026-12-02',
    units: ['DA_Braum19', 'DA_Viego19', 'DA_Yone19', 'DA_Yorick19', 'DA_Draven19', 'DA_Kaisa19', 'DA_Gnar19'],
    carries: ['DA_Viego19', 'DA_Draven19'],
    tanks: ['DA_Braum19'],
    extraUnits: ['DA_TwistedFate19'],
    positions: {
      DA_Braum19: 25,
      DA_Viego19: 8, DA_Yone19: 11, DA_Yorick19: 12,
      DA_Draven19: 1, DA_Kaisa19: 4, DA_Gnar19: 7,
    },
    levelling: 'Reroll 3 vàng · đánh ở cấp 7',
    steps: [
      { title: 'Khi nào chơi', lines: [
        'Có Viego sớm (nhất là có **Kiếm** và thắng chuỗi): mỗi 8 lần tham gia hạ gục Viego nhận thêm 1 kiếm vĩnh viễn',
        'Hai kiểu: Xạ Thuật Sư (đây) hoặc 6 Đồ Tể — chọn theo tướng 3 vàng rơi ra',
      ] },
      { title: 'Đồ', lines: [
        'Viego: **Áo Choàng Bóng Tối + Vô Cực** (bắt buộc), đồ thứ 3 tuỳ (Chùy, Sterak…)',
        'Draven: có Chùy Vạch Ngưng thì cho Draven cầm, đổi Cung Xanh',
        'Lựa chọn Pentakill (riff): chia **50% sát thương / 50% đỡ đòn**',
      ] },
      { title: 'Twisted Fate', lines: [
        'Roll ra TF (Xạ Thuật Sư thứ 4) ở cấp 7: thêm TF, giữ Yorick cho Dũng Sĩ',
        'Nội tại TF: cửa hàng có nhiều tướng cùng giá (vd 4–5 tướng 3 vàng) thì **ngừng roll**',
      ] },
    ],
  },
  {
    id: 'emche-viego-do-te',
    name: 'Viego 6 Đồ Tể (reroll)',
    source: 'Em Chè ĐTCL — Top 10 đội đầu mùa 19 (YouTube, 28:00)',
    added: '2026-12-02',
    units: ['DA_Amumu19', 'DA_Kayn19', 'DA_Camille19', 'DA_Yasuo19', 'DA_Yone19', 'DA_Briar19', 'DA_Viego19'],
    carries: ['DA_Viego19', 'DA_Briar19'],
    tanks: ['DA_Amumu19'],
    extraUnits: [],
    positions: {
      DA_Amumu19: 25,
      DA_Kayn19: 2, DA_Camille19: 3, DA_Yasuo19: 4, DA_Yone19: 5, DA_Briar19: 6, DA_Viego19: 7,
    },
    levelling: 'Reroll 3 vàng · đánh ở cấp 7',
    steps: [
      { title: 'Cách chơi', lines: [
        'Viego chủ lực, Briar phụ (3 vàng), Amumu đỡ đòn. Đồ Tể **lùi xuống hàng cuối**',
        'Yasuo (cấp 7): 6 cấp sao True Damage hoặc Đồ Tể khác nhau',
        'Đồ Viego như kiểu Xạ Thuật Sư: Áo Choàng Bóng Tối + Vô Cực',
      ] },
    ],
  },
];
