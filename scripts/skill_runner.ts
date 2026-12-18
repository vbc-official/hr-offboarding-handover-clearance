import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "072",
  "slug": "hr-offboarding-handover-clearance",
  "title": "Quy trình nghỉ việc, bàn giao tài sản và thu hồi quyền hệ thống",
  "description": "Chuẩn hóa quy trình tiếp nhận nghỉ việc (Offboarding), kiểm soát bàn giao công việc - tài sản - công nợ, thu hồi quyền truy cập hệ thống CNTT kịp thời và thực hiện phỏng vấn nghỉ việc (Exit Interview).",
  "category": "Nhân sự, Lao động, Lương & BHXH 2026",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin nhân sự nghỉ việc",
      "detail": "Họ tên, chức danh, phòng ban, ngày làm việc cuối cùng (Last Working Day - LWD)."
    },
    {
      "field": "Danh mục tài sản và công cụ đã cấp",
      "detail": "Laptop, điện thoại, thẻ từ, chìa khóa, đồng phục, xe công ty, sim số."
    },
    {
      "field": "Danh sách tài khoản hệ thống CNTT",
      "detail": "Email công ty, VPN, ERP/CRM, GitHub/Cloud, tài khoản mạng xã hội/quảng cáo công ty."
    },
    {
      "field": "Tình trạng tạm ứng và công nợ",
      "detail": "Tiền tạm ứng công tác, khoản vay nhân viên, chi phí đào tạo cam kết (nếu có)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác nhận ngày làm việc cuối và kích hoạt Checklist Offboarding",
      "actions": [
        "Gửi thông báo nội bộ đến các bộ phận liên quan (Quản lý, IT, Hành chính, Kế toán) ngay khi đơn nghỉ việc/quyết định chấm dứt được duyệt.",
        "Thiết lập mốc thời gian bàn giao cụ thể trước ngày làm việc cuối cùng (LWD)."
      ]
    },
    {
      "stepTitle": "Bàn giao công việc, hồ sơ và tài liệu chuyên môn",
      "actions": [
        "Nhân viên lập Biên bản bàn giao công việc: các dự án đang chạy, đầu mối khách hàng/đối tác, tài liệu lưu trữ, các công việc tồn đọng.",
        "Người nhận bàn giao và Trưởng bộ phận ký xác nhận đã tiếp nhận đầy đủ."
      ]
    },
    {
      "stepTitle": "Thu hồi tài sản vật lý và đối chiếu công nợ tài chính",
      "actions": [
        "Bộ phận Hành chính/IT kiểm tra tình trạng vật lý của laptop, thiết bị, thẻ nhân viên, chìa khóa và ký Phiếu thu hồi tài sản.",
        "Kế toán kiểm tra hoàn ứng, công nợ cá nhân để đưa vào bảng quyết toán lương cuối cùng."
      ]
    },
    {
      "stepTitle": "Thu hồi quyền truy cập hệ thống CNTT đúng thời điểm",
      "actions": [
        "Thực hiện khóa/thu hồi quyền truy cập email, VPN, hệ thống nội bộ, đổi mật khẩu tài khoản dùng chung ngay vào cuối giờ ngày LWD (hoặc ngay lập tức đối với trường hợp sa thải/rủi ro bảo mật cao).",
        "Thiết lập chuyển tiếp email công việc sang người quản lý hoặc người nhận bàn giao."
      ]
    },
    {
      "stepTitle": "Phỏng vấn nghỉ việc (Exit Interview) và hoàn tất hồ sơ pháp lý",
      "actions": [
        "HR thực hiện Exit Interview để lắng nghe phản hồi khách quan về môi trường, quản lý, đãi ngộ.",
        "Nhắc lại nghĩa vụ bảo mật thông tin (NDA), thanh toán lương cuối trong 14 ngày làm việc và trả sổ BHXH/chứng từ thuế."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc tách bạch: Trách nhiệm bàn giao tài sản là nghĩa vụ của NLĐ, nhưng doanh nghiệp KHÔNG được giữ lương quá 14 ngày làm việc hoặc giữ sổ BHXH để ép bàn giao (cần xử lý bồi thường dân sự/vật chất theo quy định nếu có thiệt hại).",
    "Quy tắc bảo mật Zero-Trust: Mọi tài khoản truy cập từ xa (VPN, Cloud, Email) phải được vô hiệu hóa trong vòng tối đa 2 giờ sau giờ làm việc cuối cùng.",
    "Thời hạn hoàn tất thanh toán và trả sổ BHXH: Trong vòng 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ theo Điều 48 Bộ luật Lao động 2019."
  ],
  "pitfalls": [
    "Quên thu hồi quyền truy cập GitHub, Google Drive, tài khoản quảng cáo hoặc trang quản trị dẫn đến rủi ro rò rỉ hoặc phá hoại dữ liệu sau khi nghỉ việc.",
    "Giữ lại toàn bộ lương tháng cuối hoặc không chịu chốt sổ BHXH cho nhân viên vì chưa ký xong giấy bàn giao (vi phạm Điều 48 BLLĐ 2019).",
    "Không kiểm tra công nợ tạm ứng trước khi chi trả lương cuối kỳ."
  ],
  "checklist": [
    "Phiếu bàn giao liên phòng ban (Clearance Form: Quản lý - IT - Hành chính - Kế toán - HR).",
    "Biên bản bàn giao công việc và Biên bản thu hồi tài sản.",
    "Checklist thu hồi quyền truy cập hệ thống CNTT cho bộ phận IT.",
    "Bảng câu hỏi Phỏng vấn nghỉ việc (Exit Interview) và mẫu Báo cáo tổng hợp nguyên nhân nghỉ việc."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
