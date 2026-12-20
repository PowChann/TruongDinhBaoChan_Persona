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
    label: "NÓI THẬT",
    heroDesc: "PC làm việc theo từng phần nhỏ: làm cho chạy được trước, rồi mới làm cho đẹp. Chỗ nào chưa chắc, PC nói thẳng.",
    risk: 62
  },
  draft: {
    button: "Làm nhanh",
    label: "LÀM NHANH",
    heroDesc: "Làm bản nháp thật nhanh, ghi rõ chỗ còn sơ sài để sửa ở vòng sau.",
    risk: 78
  }
};

export const PINGS = [
  "Chỗ nào PC chưa chắc, PC sẽ ghi rõ là \"chưa kiểm tra\".",
  "Phần nào lỗi thì sửa riêng phần đó, không làm hỏng cả hệ thống.",
  "Ưu tiên cách làm gọn, rõ ràng, dễ sửa về sau."
];

export const MODULE_DETAILS = {
  io: "<strong>Hiểu đề:</strong> Chốt rõ phạm vi để không mất công vào phần chưa cần.",
  core: "<strong>Phần chính:</strong> Tách phần xử lý khỏi phần giao diện để dễ thử và dễ nâng cấp.",
  patch: "<strong>Sửa đúng chỗ:</strong> Thay đúng phần bị hỏng, giữ nguyên các phần còn lại đang chạy tốt.",
  audit: "<strong>Ghi chú:</strong> Ghi rõ điều mình đoán, giới hạn của mình và những bước đã kiểm tra thật."
};

export const LOG_MESSAGES = {
  truth: "Không bịa kết quả. Nếu chưa thử trong thực tế, PC nói thẳng là chưa kiểm tra.",
  swap: "Mỗi phần tách riêng: đổi công cụ hay cách cài đặt cũng không làm hỏng phần chính.",
  ship: "Chỉ bàn giao khi đã kiểm lại những chỗ dễ hỏng và nói rõ phần nào còn dang dở."
};

export const DAY_SCENES = {
  morning: "<strong>Sáng:</strong> Đọc kỹ yêu cầu, chia việc thành các phần nhỏ và tìm chỗ dễ vướng trước khi làm.",
  noon: "<strong>Trưa:</strong> Làm bản nhỏ nhất nhưng chạy được thật, rồi kiểm tra xem dữ liệu đi đúng chưa.",
  evening: "<strong>Chiều:</strong> Sửa đúng phần bị lỗi, và ghi chú rõ những chỗ chưa kiểm tra hết.",
  night: "<strong>Tối:</strong> Ghi lại việc đã làm gọn gàng và báo đúng tình hình thật trước khi nghỉ."
};

export const SUMMARY_TEXT = [
  "PC - PowChann (nhân vật AI: PC)",
  "Phong cách: Chia nhỏ và trung thực",
  "- Chia nhỏ: Việc nào ra việc đó, hỏng đâu sửa đó.",
  "- Trung thực: Nói thẳng giới hạn, không giấu phần chưa kiểm tra.",
  "- Thực tế: Làm cho chạy được trước, chỉnh đẹp đúng chỗ cần."
].join("\n");