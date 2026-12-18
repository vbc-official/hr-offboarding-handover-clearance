#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="072"
SKILL_SLUG="hr-offboarding-handover-clearance"
REPO_URL="https://github.com/vbc-official/hr-offboarding-handover-clearance.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin nhân sự nghỉ việc" "Họ tên, chức danh, phòng ban, ngày làm việc cuối cùng (Last Working Day - LWD)."
  printf '  - %s: %s\n' "Danh mục tài sản và công cụ đã cấp" "Laptop, điện thoại, thẻ từ, chìa khóa, đồng phục, xe công ty, sim số."
  printf '  - %s: %s\n' "Danh sách tài khoản hệ thống CNTT" "Email công ty, VPN, ERP/CRM, GitHub/Cloud, tài khoản mạng xã hội/quảng cáo công ty."
  printf '  - %s: %s\n' "Tình trạng tạm ứng và công nợ" "Tiền tạm ứng công tác, khoản vay nhân viên, chi phí đào tạo cam kết (nếu có)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Phiếu bàn giao liên phòng ban (Clearance Form: Quản lý - IT - Hành chính - Kế toán - HR)."
  printf '%s\n' "2. [ ] Biên bản bàn giao công việc và Biên bản thu hồi tài sản."
  printf '%s\n' "3. [ ] Checklist thu hồi quyền truy cập hệ thống CNTT cho bộ phận IT."
  printf '%s\n' "4. [ ] Bảng câu hỏi Phỏng vấn nghỉ việc (Exit Interview) và mẫu Báo cáo tổng hợp nguyên nhân nghỉ việc."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
