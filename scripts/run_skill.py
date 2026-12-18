#!/usr/bin/env python3
"""Python runner and input validator for hr-offboarding-handover-clearance."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
