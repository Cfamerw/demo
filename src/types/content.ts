export type Locale = 'zh-CN' | 'en-US'

export interface ReportMeta {
  year: string
  title: string
  subtitle: string
  locale: Locale
  version: string
}

export interface ReportSummary {
  teacherName: string
  joinDate: string
  platformName: string
  daysCount: number
  yearsCount: number
}

export interface ReportKpi {
  loginCount: number
  stayMinutes: number
  surpassCity: number
  surpassDistrict: number
  surpassSchool: number
}

export interface ReportStudyStats {
  firstCourseDate: string
  firstCourseName: string
  videoCount: number
  postCount: number
  commentCount: number
  homeworkCount: number
  medalName: string
}

export interface ReportConfig {
  meta: ReportMeta
  summary: ReportSummary
  kpi: ReportKpi
  studyStats: ReportStudyStats
}

