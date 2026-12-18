<#
.SYNOPSIS
PowerShell runner for standalone skill repository hr-offboarding-handover-clearance.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hr-offboarding-handover-clearance'
)

$ErrorActionPreference = 'Stop'
$SkillId = '072'
$SkillSlug = 'hr-offboarding-handover-clearance'
$RepoUrl = 'https://github.com/vbc-official/hr-offboarding-handover-clearance.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin nhân sự nghỉ việc'; Detail = 'Họ tên, chức danh, phòng ban, ngày làm việc cuối cùng (Last Working Day - LWD).' },
    @{ Field = 'Danh mục tài sản và công cụ đã cấp'; Detail = 'Laptop, điện thoại, thẻ từ, chìa khóa, đồng phục, xe công ty, sim số.' },
    @{ Field = 'Danh sách tài khoản hệ thống CNTT'; Detail = 'Email công ty, VPN, ERP/CRM, GitHub/Cloud, tài khoản mạng xã hội/quảng cáo công ty.' },
    @{ Field = 'Tình trạng tạm ứng và công nợ'; Detail = 'Tiền tạm ứng công tác, khoản vay nhân viên, chi phí đào tạo cam kết (nếu có).' }
)
$Checklist = @(
    'Phiếu bàn giao liên phòng ban (Clearance Form: Quản lý - IT - Hành chính - Kế toán - HR).',
    'Biên bản bàn giao công việc và Biên bản thu hồi tài sản.',
    'Checklist thu hồi quyền truy cập hệ thống CNTT cho bộ phận IT.',
    'Bảng câu hỏi Phỏng vấn nghỉ việc (Exit Interview) và mẫu Báo cáo tổng hợp nguyên nhân nghỉ việc.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Quy trình nghỉ việc, bàn giao tài sản và thu hồi quyền hệ thống'
            Category = 'Nhân sự, Lao động, Lương & BHXH 2026'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
