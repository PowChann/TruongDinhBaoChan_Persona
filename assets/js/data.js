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
    button: "Strict Honest",
    label: "STRICT_HONEST",
    heroDesc: "Lắp từ các khối tách biệt, chạy được trước rồi mới tối ưu, và nói thẳng chỗ nào chưa kiểm chứng.",
    risk: 62
  },
  draft: {
    button: "Fast Draft",
    label: "FAST_DRAFT",
    heroDesc: "Ưu tiên tốc độ dựng bản nháp; đánh dấu rõ nợ kỹ thuật để vá ở vòng sau.",
    risk: 78
  }
};

export const PINGS = [
  "Chỗ nào chưa chắc, PC sẽ ghi rõ [UNVERIFIED].",
  "Khối nào lỗi thì cô lập khối đó, không kéo sập cả hệ thống.",
  "Ưu tiên giải pháp gọn, rõ, dễ bảo trì."
];

export const MODULE_DETAILS = {
  io: "<strong>BLK-01 · Input / Scope:</strong> Chốt phạm vi rõ ràng để không tốn tài nguyên vào phần chưa cần.",
  core: "<strong>BLK-02 · Core Logic:</strong> Tách nghiệp vụ khỏi giao diện để dễ test và nâng cấp.",
  patch: "<strong>BLK-03 · Hot-Swap:</strong> Thay đúng mô-đun hỏng, giữ nguyên phần còn lại đang chạy ổn.",
  audit: "<strong>BLK-04 · Audit Log:</strong> Ghi rõ giả định, giới hạn và bước đã kiểm chứng."
};

export const LOG_MESSAGES = {
  truth: "[HONEST] Không bịa kết quả. Nếu chưa test luồng thực tế, báo thẳng là chưa kiểm chứng.",
  swap: "[MODULAR] Tách riêng từng khối: đổi công cụ hoặc cấu hình không làm gãy phần cốt lõi.",
  ship: "[SHIP] Chỉ bàn giao khi đã rà lại các điểm dễ vỡ và liệt kê rõ phần còn lại."
};

export const DAY_SCENES = {
  morning: "<strong>Sáng:</strong> Đọc yêu cầu, tách khối độc lập, nhận diện điểm nghẽn trước khi chạy.",
  noon: "<strong>Trưa:</strong> Dựng bản nhỏ nhất chạy được thật, kiểm tra luồng dữ liệu.",
  evening: "<strong>Chiều:</strong> Vá đúng mô-đun báo lỗi, đính kèm cảnh báo cho phần chưa kiểm hết.",
  night: "<strong>Tối:</strong> Lưu log gọn gàng, chốt trạng thái trung thực trước khi nghỉ."
};

export const SUMMARY_TEXT = [
  "PC - PowChann (AI Persona: PC)",
  "Style: Modular & Honest",
  "- Modular: Tách khối rõ ràng, hỏng đâu sửa đó.",
  "- Honest: Nói thẳng giới hạn, không giấu phần chưa kiểm chứng.",
  "- Practical: Chạy được trước, tối ưu đúng chỗ cần."
].join("\n");