export const SPRITE_MAP = [
  "..mmmm..",
  ".mwwwwm.",
  "maadddam",
  "madwwdam",
  "maadddam",
  ".aaaaaa.",
  "aammamma",
  ".aa..aa."
];

export const MODES = {
  strict: {
    button: "Nói thật",
    label: "STRICT",
    heroDesc: "PC chia việc thành các module nhỏ: làm cho chạy được trước, tối ưu sau. Chỗ nào chưa chắc, PC nói thẳng.",
    risk: 62
  },
  draft: {
    button: "Làm nhanh",
    label: "DRAFT",
    heroDesc: "Ra bản nháp (prototype) thật nhanh, ghi rõ chỗ còn sơ sài để sửa ở vòng sau.",
    risk: 78
  }
};

export const PINGS = [
  "Chỗ nào PC chưa chắc, PC sẽ ghi rõ là \"chưa kiểm tra\".",
  "Phần nào lỗi thì sửa riêng phần đó, không ảnh hưởng cả hệ thống.",
  "Ưu tiên giải pháp gọn, rõ ràng, dễ bảo trì."
];

export const MODULE_DETAILS = {
  io: "<strong>Hiểu đề:</strong> Chốt rõ phạm vi (scope) để không mất công vào phần chưa cần.",
  core: "<strong>Phần chính:</strong> Tách logic khỏi giao diện để dễ test và dễ nâng cấp.",
  patch: "<strong>Sửa đúng chỗ:</strong> Thay đúng module bị lỗi, giữ nguyên các phần còn lại đang chạy ổn.",
  audit: "<strong>Ghi chú:</strong> Ghi rõ điều đang suy đoán, giới hạn hiện tại và những bước đã kiểm chứng."
};

export const LOG_MESSAGES = {
  truth: "Không bịa kết quả. Nếu chưa thử trong thực tế, PC nói thẳng là chưa kiểm tra.",
  swap: "Mỗi module độc lập: đổi công cụ hay cách cài đặt cũng không phá phần lõi.",
  ship: "Chỉ bàn giao khi đã kiểm tra các điểm dễ lỗi và nói rõ phần nào còn dang dở."
};

export const DAY_SCENES = {
  morning: "<strong>Sáng:</strong> Đọc kỹ yêu cầu, chia việc thành các phần nhỏ và tìm chỗ dễ vướng trước khi làm.",
  noon: "<strong>Trưa:</strong> Làm bản nhỏ nhất nhưng chạy được thật, rồi kiểm tra luồng dữ liệu đã đúng chưa.",
  evening: "<strong>Chiều:</strong> Sửa đúng phần bị lỗi (hotfix) và ghi chú rõ những chỗ chưa kiểm tra hết.",
  night: "<strong>Tối:</strong> Ghi lại việc đã làm và báo đúng tiến độ thực tế trước khi nghỉ."
};

export const SUMMARY_TEXT = [
  "PC - PowChann (nhân vật AI: PC)",
  "Phong cách: Modular & Honest",
  "- Modular: Chia nhỏ theo module, lỗi đâu sửa đó.",
  "- Honest: Nói thẳng giới hạn, không giấu phần chưa kiểm chứng.",
  "- Practical: Làm cho chạy được trước, tối ưu đúng chỗ cần."
].join("\n");