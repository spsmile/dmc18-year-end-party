/* ===== CHỈ CẦN SỬA FILE NÀY ===== */
window.EVENT = {
  // Link Web App của Google Apps Script (kết thúc bằng /exec). Để trống = chế độ xem thử, không ghi nhận phản hồi.
  endpoint: "https://script.google.com/macros/s/AKfycbwo-42QlcsTVapuLqK_uqhZ4ltIakDgqyYDct31meq8c9Ds6IxzZrdsufk5r7_Jsq2Kfw/exec",

  // Thời gian, giờ Việt Nam
  start: "2027-01-09T09:30",
  end: "2027-01-09T13:30",

  // Địa điểm
  venue: "Trung tâm Tiệc cưới & Sự kiện – Gamuda Gardens Club",
  address: "Km 4,4 đường Pháp Vân, Khu đô thị Gamuda Gardens, phường Hoàng Mai, thành phố Hà Nội",
  map: "https://maps.app.goo.gl/g9rwSeW1wJamVsBX6",   // link Google Maps

  slogan: "Tiệc tri ân & Bứt phá hành trình mới",
  program: [
    ["09:30 – 10:00", "Đón khách & Check-in"],
    ["10:00 – 11:00", "Tổng kết & Vinh danh"],
    ["11:00 – 13:30", "Khai tiệc & Gala giao lưu"]
  ],
  dresscode: "",       // để trống = không hiện
  gift: "",            // lời nhắn thêm; để trống = không hiện

  music: "assets/nhac.mp3",   // nhạc nền; để trống = không có nhạc
  maxGuests: 5,       // số người tối đa mỗi lời mời
  contact: "088.634.1818",
  defaultName: "Quý Khách hàng & Đối tác"
};
