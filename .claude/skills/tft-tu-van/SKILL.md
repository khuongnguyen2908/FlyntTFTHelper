---
name: tft-tu-van
description: Tư vấn khi chơi Teamfight Tactics (TFT) Set 19. Dùng khi người dùng dán ảnh chụp màn hình trận TFT, hoặc hỏi nên roll / lên cấp / giữ vàng, mua bán tướng nào, chơi đội hình nào, lên đồ gì từ mảnh đang có, chọn lõi (augment) nào, nhà khác đang chơi gì / tranh tướng nào, hay bất cứ câu hỏi nào về tướng, tộc hệ, trang bị, lõi TFT. Cũng dùng khi người dùng nói "bắt đầu chơi" / "dừng chơi" (chế độ tự đọc ảnh Win+PrtScn rồi cập nhật web), hoặc khi lệnh nền scripts/wait-shot.mjs thoát với dòng "SHOT ...".
---

# Tư vấn TFT

Việc này **chỉ đọc**: trả lời luôn, không cần chờ đồng ý. Người dùng chơi nhiều và hiểu cơ chế, nên trả lời **ngắn, đi thẳng vào việc cần làm**.
Không giải thích kiến thức cơ bản trừ khi được hỏi. Trả lời bằng tiếng Việt, tên tướng / đồ / lõi dùng tên tiếng Việt như trong game kèm tên tiếng Anh khi dễ nhầm.

## Dữ liệu (đọc trước khi khuyên)

Tất cả ở `data/set19/` (tạo bởi `scripts/update-data.mjs`, nguồn MetaTFT):

| File | Có gì |
|---|---|
| `meta.json` | Set, bản (pbe/live), thời điểm tải (`fetchedAt`), số trận của bảng đội hình |
| `units.json` | Tướng: `name` (Việt), `nameEn`, `cost`, `traits` (id), `role`, `stats`, `ability.desc` (số a/b/c = 1★/2★/3★), `unlock` (điều kiện mở khoá, null = có sẵn trong shop) |
| `traits.json` | Tộc hệ: `name`, `type` (origin/class/unique), `steps` (mốc kích + hiệu ứng), `units` |
| `items.json` | Trang bị: `kind` (component/craftable/emblem/artifact/radiant/support/other), `from` (2 mảnh), `desc` |
| `augments.json` | Lõi: `rarity` (Silver/Gold/Prismatic), `tags`, `traits` liên quan, `desc` |
| `comps.json` | Đội hình mạnh: `units`, `carries`, `builds` (đồ của chủ lực + hạng TB), `avg` (hạng trung bình, thấp = tốt), `count`, `tier` S–D, `levelling` (lvl 5/6/7 = reroll; Standard; Fast 8/9), `extraUnits`, `counters` (khắc chế: `{id, d, s}`, d = hạng đổi khi sảnh có đội `id`, dương = tệ hơn, s = độ giống), `selfMirror`, `positions` (ô hay đặt của từng tướng, cell 1..28, hàng = floor((cell-1)/7), 0 = hàng cuối, 3 = hàng đầu), `path` (lộ trình theo cấp: `path["5"] = { stage: "3-2", boards: [{units, avg, win, count}, ...] }`, phần tử đầu là bàn chính) |
| `unitItems.json` | Theo từng tướng: đồ hay lên nhất (`items` có `avg`) và bộ 3 món tốt (`builds`) |
| `itemHolders.json` | Tạo tác / ấn / đồ Ánh Sáng (rank): `items[itemId] = {avg, pick, holders: [{u, n, avg, d}]}`; `d` âm = tướng đó cầm món này về hạng tốt hơn thường ngày. Chỉ tin `n ≥ 60`. Dùng khi khuyên đưa tạo tác / ấn cho ai. |
| `web/guides.js` | **Đội tự ghi** từ bài hướng dẫn người dùng lưu (`window.TFT_GUIDES`): `units`, `carries`, `tanks`, `extraUnits`, `positions` (ô 1..28), `levelling`, `steps` (cách chơi, mở khoá), `source`. Không có số liệu hạng. |

- Tìm bằng Grep theo tên (Việt hoặc Anh) hay id, **không đọc nguyên file lớn**. Ví dụ: Grep `"nameEn": "Jinx"` trong `data/set19/units.json` với vài dòng sau.
- Mở đầu mỗi lần tư vấn: xem `meta.json`. Nếu `fetchedAt` cũ hơn 3 ngày, cuối câu trả lời nhắc một dòng: "Dữ liệu đã cũ X ngày, nói *cập nhật dữ liệu* để tải lại."
- Số liệu PBE: ít trận, đổi nhanh, nên coi bậc S–D là tham khảo. Đội có `tier: "?"` là chưa đủ trận.
- Không bịa cơ chế, số liệu. Chưa có trong dữ liệu và không chắc thì nói "chưa rõ".

## Đọc ảnh chụp màn hình

Đọc lần lượt, ghi lại những gì thấy được:
1. **Vòng** (vd 3-2, góc trên), **vàng**, **cấp + XP**, **máu** và thứ hạng (danh sách người chơi bên phải), **chuỗi thắng / thua**.
2. **Cửa hàng** (5 tướng dưới cùng), **hàng chờ**, **bàn cờ** (tướng + số sao + đồ đang cầm).
3. **Mảnh / đồ trong kho** (bên trái), **lõi đã chọn** (biểu tượng bên trái hoặc khi rê chuột), **lựa chọn lõi** nếu đang chọn.
4. **Tộc hệ đang kích** (cột bên trái).
5. Ảnh bàn nhà khác: tướng chủ lực, tộc hệ chính, đồ, cấp của từng nhà.

Chỗ nào mờ / bị che / không chắc: ghi vào mục **Chưa chắc**, đừng đoán. Cần thì xin người dùng chụp lại phần đó.

## Cách suy nghĩ

- **Đội tự ghi:** khi bàn người dùng hợp một bài trong `web/guides.js`, nhắc bài đó và các bước trong `steps` (nhất là mở khoá). Nói rõ là theo bài đã lưu, không phải số liệu.
- **Đội hình:** so tướng + đồ đang có với `comps.json`. Ưu tiên đội (1) có sẵn chủ lực hoặc nhiều tướng, (2) mảnh đồ đang có ghép được đồ chủ lực, (3) ít nhà khác tranh, (4) `avg` tốt. Giữa 2 đội ngang nhau, chọn đội linh hoạt hơn ở thời điểm hiện tại.
- **Nhắc mở khoá (Set 19):** với đội đang khuyên, liệt kê tướng có `unlock` mà người dùng chưa có, kèm điều kiện và việc cần làm ngay (vd đủ Ziggs 2★ thì nhắc cho cầm 1 đồ; Seraphine phải roll 4 lần trước vòng 2-4). Đưa lên đầu câu trả lời nếu sắp lỡ.
- **Nhắc lõi nhiệm vụ:** thấy lõi Prismatic Tour (Ionic Spark cần giữ 7 Ionic Spark kích hoạt 10 vòng để nhận chữ ký rồi đặt 10; Heartsteel 7; Pentakill 7 + cấp 10; True Damage 5 + đúng chuỗi; K/DA 21 cấp sao) hoặc lõi có điều kiện (Ngàn Nhát Cắt, Quản Lý Cổ Đông, Nhà Máy Tái Chế...) thì nhắc rõ đang thiếu gì.
- **Bàn theo cấp:** khi khuyên nên đặt tướng gì ở cấp hiện tại, lấy `path[cấp].boards[0]` của đội đang nhắm, so với tướng người dùng có; thiếu tướng thì xem 2 bàn thay thế.
- **Sảnh đấu:** khi thấy bàn nhà khác, đoán đội của từng nhà rồi cộng `counters[].d` của đội đang khuyên với các đội đó (đội trùng chính nó dùng `selfMirror`). Tổng > +0.3 hạng thì cân nhắc đổi sang đội có `avg + tổng d` thấp nhất.
- **Vị trí:** khi được hỏi xếp vị trí, dùng `positions` của đội (ô có `n` lớn nhất cho từng tướng, tránh trùng ô).
- **Tướng bị tranh:** đếm số nhà đang giữ cùng tướng chủ lực / cùng tộc hệ chính. Hai nhà trở lên chơi cùng đội reroll thì nên đổi hướng.
- **Mở khoá (Set 19):** tướng có `unlock` chỉ ra shop khi đạt điều kiện. Đừng khuyên đi đội cần tướng chưa mở khoá trừ khi điều kiện dễ đạt, và nói rõ điều kiện.
- **Lên cấp / roll:** mốc chuẩn 2-1 cấp 4, 2-5 cấp 5, 3-2 cấp 6, 3-5/4-1 cấp 7, 4-2 cấp 8, 5-1 cấp 9 (tuỳ đội). Đội reroll thì giữ cấp và roll phần vàng trên 50 tới khi chủ lực 3★. Đội lên nhanh thì giữ 50 vàng, roll mạnh ở cấp 8 / 9. Máu ≤ 30–40 thì ưu tiên mạnh ngay.
- **Đồ:** lấy đồ chủ lực từ `builds` của đội đang nhắm, hoặc `unitItems` của tướng. Chọn cách ghép dùng được nhiều mảnh nhất cho chủ lực ưu tiên. Đồ tank đưa cho tank chính. Nên ghép sớm để giữ máu thay vì ôm mảnh. Nhắc mảnh nào nên giữ chờ món chuẩn.
- **Lõi:** chưa có số liệu tỉ lệ thắng của lõi Set 19 (PBE). Đánh giá theo: hợp đội đang nhắm (traits, đồ, kinh tế) > sức mạnh ngay > linh hoạt. Nói rõ đây là nhận định, không phải số liệu.

## Mẫu trả lời

Ngắn gọn, mỗi mục 1–3 dòng, bỏ mục không liên quan:

```
**Tình hình:** 3-2 · cấp 5 · 32 vàng · 78 máu · thua 2 trận liền
**⚠ Nhắc:** đủ Ziggs 2★ → cho cầm 1 đồ để mở Kobuko; đang 5/7 Ionic Spark, chưa nhận chữ ký album
**Làm ngay:** mua Ziggs, Lulu; bán Garen; roll tới 30 vàng tìm Kobuko 2★ rồi dừng
**Hướng đội:** Hyperpop + Kobuko (reroll cấp 5, hạng TB 3.03): có sẵn 4/9 tướng, chủ lực Kobuko. Dự phòng: …
**Đồ:** ghép ngay Cuồng Đao (Cung + Gậy) cho Ziggs; giữ Đai + Giáp chờ Thạch Giáp cho Kobuko
**Lõi:** chọn A > B > C. A vì …
**Nhà khác:** nhà 3 và nhà 6 cùng giữ Kobuko, nên cân nhắc đổi sang …
**Chưa chắc:** không đọc rõ đồ trên Lux
```

Nếu người dùng chỉ hỏi một câu (vd "Jinx lên đồ gì?"), trả lời đúng câu đó, có số liệu từ dữ liệu, không dùng cả mẫu.

## Chế độ tự đọc ảnh (Win+PrtScn → web tự cập nhật)

> Chậm (20–46 giây / ảnh). Trong ván người dùng dùng `Doc-man-hinh.bat` (OCR trên máy, không cần Claude).
> Chế độ này chỉ để hỏi sâu khi người dùng nói "bắt đầu chơi".

Người dùng chụp bằng **Win+PrtScn** trong game; Claude tự đọc ảnh rồi ghi `web/live.js`, web (mở trên máy) đọc lại mỗi 3 giây
và cập nhật Bàn của tôi / Nhà khác / vòng, cấp, vàng, máu / mảnh đồ + khung 🤖 Lời khuyên. Việc này đã được người dùng đồng ý, làm luôn không hỏi.

**"bắt đầu chơi":**
1. Đọc `shots/config.json` (`{"name": "<tên trong game>"}`). Chưa có thì hỏi tên trong game một lần rồi lưu vào đó
   (`shots/` không đưa lên git, repo công khai nên không ghi tên vào file khác).
2. Chạy `node scripts/wait-shot.mjs` ở **chế độ nền** (run_in_background). Báo một dòng: đang chờ ảnh, nhớ mở `web/index.html`,
   game để chế độ Borderless.

**Khi lệnh nền thoát:**
- In `SHOT <đường dẫn>`:
  1. Chạy lại ngay `node scripts/wait-shot.mjs` ở chế độ nền (để không lỡ ảnh tiếp; ảnh chụp lúc đang bận vẫn được nhận nhờ `shots/.last`).
  2. Đọc ảnh (Read). Không phải màn hình TFT → bỏ qua, không ghi gì.
  3. Xác định bàn của ai: cửa hàng, vàng, cấp ở dưới luôn là của người dùng; bàn cờ là của nhà khác khi đang soi
     (tên người chơi khác hiện trên bàn / dòng của họ được chọn ở danh sách bên phải). So với tên trong `shots/config.json`.
  4. Ghi `shots/live-input.json` (mẫu đầy đủ ở đầu `scripts/write-live.mjs`):
     - Bàn mình: `kind: "self"`, `units` = tướng trên bàn + hàng chờ (không lấy cửa hàng), `stage`, `level`, `gold`, `hp`, `comps` = mảnh trong kho.
     - Nhà khác: `kind: "opp"`, `opp` = tên người chơi đó, `units` = tướng trên bàn họ.
     - Chỉ ghi thứ đọc rõ; ô không đọc được thì bỏ (null). Tướng trùng tên ghi kèm tộc: `"Akali (True Damage)"`.
     - `advice`: 2–4 dòng rất ngắn theo **Cách suy nghĩ** ở trên, dòng đầu là việc làm ngay (mua / bán / roll / lên cấp), có nhắc mở khoá / lõi nhiệm vụ nếu gấp.
       Ảnh nhà khác: nói họ đang đi đội gì, có tranh tướng của người dùng không. `**chữ**` = in đậm. Thứ không chắc thì thêm dòng "Chưa chắc: …".
  5. Chạy `node scripts/write-live.mjs`. Báo lỗi tên thì sửa theo gợi ý rồi chạy lại.
  6. Trả lời trong chat **một dòng** (giờ ảnh + đã cập nhật gì). Người dùng đang chơi, không đọc chat dài.
- In `TIMEOUT` (3 giờ không có ảnh): hỏi có chơi tiếp không, không tự chạy lại.

**"dừng chơi":** dừng lệnh nền wait-shot (TaskStop), báo một dòng.

## Lưu bài hướng dẫn ("note thêm bài này")

Người dùng dán bài / ảnh đội hình và bảo note → thêm một mục vào `web/guides.js` (theo mẫu ở đầu file), làm luôn:
- Tên tướng trong ảnh → mã trong `data/set19/units.json` (Grep theo `nameEn`). Tướng không có trong Set 19 thì bỏ và báo lại.
- Vị trí: hàng trên cùng của ảnh team builder là hàng đầu (phía địch) = hàng 3; ô = hàng × 7 + cột + 1. Hàng 2 và 4 (tính từ trên) lệch nửa ô sang phải.
- Chép nội dung bài thành `steps`, sửa lỗi chính tả, giữ nguyên ý; đối chiếu điều kiện mở khoá với `units.json` (`unlock`, `unlockLevel`), lệch thì báo.
- Đồ trong ảnh thường mờ: không đoán; web tự gợi ý đồ theo số liệu tướng.
- Ghi `source` (tên kênh / bài). **Không** chép ảnh của người khác vào repo (repo công khai).
- Chạy `node --check web/guides.js`, mở web xem tab Đội hình mạnh.

## Web tra cứu

Người dùng có thể mở `web/index.html` để tự tra cứu. Khi hợp, gợi ý tab liên quan (Tình huống của tôi / Đội hình mạnh / Tướng / Trang bị / Lõi).
