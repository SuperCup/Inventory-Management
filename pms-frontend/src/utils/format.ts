/** 金额完整显示：千分位 + 两位小数 */
export const fmtAmount = (v: number) =>
  v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 周期格式：yyyy-MM（如 2026-01）*/
export const fmtPeriod = (v: string) => {
  if (!v || v.length < 6) return v
  const s = String(v).replace(/\D/g, '').slice(0, 6)
  if (s.length === 6) return `${s.slice(0, 4)}-${s.slice(4, 6)}`
  return v
}

/** 日期格式：yyyy-MM-dd（如 2026-01-15）*/
export const fmtDate = (v: string) => {
  if (!v) return ''
  const s = String(v).replace(/\D/g, '').slice(0, 8)
  if (s.length === 8) return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`
  return v
}

/** 日期时间格式：yyyy-MM-dd HH:mm:ss */
export const fmtDateTime = (v: string) => {
  if (!v) return ''
  const digits = String(v).replace(/\D/g, '')
  if (digits.length >= 8) {
    const d = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`
    if (digits.length >= 14) return `${d} ${digits.slice(8, 10)}:${digits.slice(10, 12)}:${digits.slice(12, 14)}`
    if (digits.length >= 12) return `${d} ${digits.slice(8, 10)}:${digits.slice(10, 12)}:00`
    return d
  }
  return v
}
