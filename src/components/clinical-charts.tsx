import {
  Activity,
  Check,
  Clock3,
  Info,
  Microscope,
  TriangleAlert,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"
import type { ReactNode } from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { Locale } from "@/lib/i18n"

type ClinicalChartCopy = {
  navigation: string
  eyebrow: string
  demoData: string
  title: string
  intro: string
  disclaimer: string
  heartRate: string
  dayShift: string
  latest: string
  inRange: string
  outOfRange: string
  aboveTarget: string
  normalRange: string
  fever: string
  medication: string
  peakAt: string
  shiftContext: string
  glucoseProfile: string
  glucoseSubtitle: string
  median: string
  percentileBand: string
  glucoseLatest: string
  glucoseContext: string
  ambulatoryPressure: string
  pressureSubtitle: string
  systolic: string
  diastolic: string
  night: string
  day: string
  nightDip: string
  pressureContext: string
  timeInRange: string
  timeInRangeSubtitle: string
  low: string
  high: string
  targetMet: string
  targetMissed: string
  targetCaption: string
  timeInRangeContext: string
  labPanel: string
  labSubtitle: string
  reference: string
  normal: string
  highFlag: string
  lowFlag: string
  normalCount: string
  labContext: string
  kaplanMeier: string
  survivalSubtitle: string
  cohortOne: string
  cohortTwo: string
  month: string
  survival: string
  survivalDifference: string
  survivalContext: string
  forestPlot: string
  forestSubtitle: string
  hazardRatio: string
  confidenceInterval: string
  nullValue: string
  crossingIntervals: string
  forestContext: string
  studyA: string
  studyB: string
  studyC: string
  hba1c: string
  ldl: string
  hemoglobin: string
  creatinine: string
}

const chartCopy: Record<Locale, ClinicalChartCopy> = {
  fa: {
    navigation: "نمودارهای بالینی",
    eyebrow: "آزمایشگاه دادهٔ سلامت",
    demoData: "داده‌های خیالی",
    title: "نمودارهای بالینی",
    intro: "نمایش نمونه‌های دادهٔ سلامت با محدودهٔ مرجع، رویدادهای زمانی و خلاصه‌های محاسبه‌شده از داده.",
    disclaimer: "همهٔ داده‌ها و افراد این صفحه خیالی‌اند؛ این نمودارها برای نمایش رابط کاربری هستند و راهنمای تشخیص یا درمان نیستند.",
    heartRate: "ضربان قلب",
    dayShift: "ساعتی · شیفت روز",
    latest: "آخرین مقدار",
    inRange: "در محدوده",
    outOfRange: "خارج از محدوده",
    aboveTarget: "بالاتر از هدف",
    normalRange: "محدودهٔ معمول ۶۰ تا ۱۰۰",
    fever: "تب",
    medication: "استامینوفن",
    peakAt: "اوج {value} ضربه در دقیقه در ساعت {time}",
    shiftContext: "از ۰۷:۰۰ تا ۱۸:۰۰ · فرد خیالی",
    glucoseProfile: "پروفایل گلوکز",
    glucoseSubtitle: "میانه و بازهٔ صدکی در طول روز",
    median: "میانه",
    percentileBand: "صدک ۱۰ تا ۹۰",
    glucoseLatest: "آخرین میانه",
    glucoseContext: "بازهٔ نمونه ۷۰ تا ۱۸۰ mg/dL · دادهٔ روزانهٔ خیالی",
    ambulatoryPressure: "فشارخون سرپایی",
    pressureSubtitle: "بازهٔ سیستولیک تا دیاستولیک · ۲۴ ساعت",
    systolic: "سیستولیک",
    diastolic: "دیاستولیک",
    night: "شب",
    day: "روز",
    nightDip: "افت شبانهٔ سیستولیک {value}٪",
    pressureContext: "میانگین‌ها از قرائت‌های نمونه محاسبه شده‌اند.",
    timeInRange: "زمان در محدوده",
    timeInRangeSubtitle: "توزیع زمان نمونه در سه بازه",
    low: "پایین",
    high: "بالا",
    targetMet: "به هدف نمایشی رسیده",
    targetMissed: "کمتر از هدف نمایشی",
    targetCaption: "هدف نمونه: دست‌کم ۷۰٪",
    timeInRangeContext: "بازهٔ نمونه ۷۰ تا ۱۸۰ mg/dL؛ نه توصیهٔ بالینی.",
    labPanel: "پنل آزمایشگاهی",
    labSubtitle: "هر نتیجه روی بازهٔ مرجع نمونه",
    reference: "بازهٔ مرجع",
    normal: "طبیعی",
    highFlag: "بالا",
    lowFlag: "پایین",
    normalCount: "در محدوده",
    labContext: "بازه‌ها نمایشی‌اند و بسته به روش آزمایش و جمعیت تغییر می‌کنند.",
    kaplanMeier: "منحنی کاپلان–مایر",
    survivalSubtitle: "برآورد بقا در دو گروه پژوهشی خیالی",
    cohortOne: "گروه A",
    cohortTwo: "گروه B",
    month: "ماه",
    survival: "بقا",
    survivalDifference: "اختلاف برآورد ۱۲ماهه: {value} واحد درصد",
    survivalContext: "نمونهٔ پژوهشی آموزشی · بدون استنباط بالینی",
    forestPlot: "نمودار فارست",
    forestSubtitle: "برآورد اثر و فاصلهٔ اطمینان ۹۵٪",
    hazardRatio: "نسبت خطر",
    confidenceInterval: "فاصلهٔ اطمینان",
    nullValue: "مقدار خنثی: ۱",
    crossingIntervals: "{count} از {total} فاصله مقدار خنثی را قطع می‌کند",
    forestContext: "مطالعات و برآوردها کاملاً فرضی‌اند.",
    studyA: "مطالعهٔ A",
    studyB: "مطالعهٔ B",
    studyC: "مطالعهٔ C",
    hba1c: "هموگلوبین A1c",
    ldl: "کلسترول LDL",
    hemoglobin: "هموگلوبین",
    creatinine: "کراتینین",
  },
  en: {
    navigation: "Clinical charts",
    eyebrow: "Health data studio",
    demoData: "Fictional data",
    title: "Clinical charts",
    intro: "Clinical-style health data examples with reference ranges, timeline events, and summaries calculated from the data.",
    disclaimer: "All people and measurements shown here are fictional. These interface examples are not diagnostic or treatment guidance.",
    heartRate: "Heart rate",
    dayShift: "Hourly · day shift",
    latest: "Latest reading",
    inRange: "In range",
    outOfRange: "Out of range",
    aboveTarget: "Above target",
    normalRange: "Typical range 60–100",
    fever: "Fever",
    medication: "Paracetamol",
    peakAt: "Peaks at {value} bpm at {time}",
    shiftContext: "07:00 to 18:00 · fictional person",
    glucoseProfile: "Glucose profile",
    glucoseSubtitle: "Median and percentile band across a day",
    median: "Median",
    percentileBand: "10th–90th percentile",
    glucoseLatest: "Latest median",
    glucoseContext: "Illustrative 70–180 mg/dL range · fictional daily data",
    ambulatoryPressure: "Ambulatory blood pressure",
    pressureSubtitle: "Systolic-to-diastolic ranges · 24 hours",
    systolic: "Systolic",
    diastolic: "Diastolic",
    night: "Night",
    day: "Day",
    nightDip: "Nighttime systolic dip {value}%",
    pressureContext: "Averages are calculated from the example readings.",
    timeInRange: "Time in range",
    timeInRangeSubtitle: "Example time distribution across three bands",
    low: "Low",
    high: "High",
    targetMet: "Illustrative target met",
    targetMissed: "Below illustrative target",
    targetCaption: "Example target: at least 70%",
    timeInRangeContext: "Illustrative 70–180 mg/dL range; not clinical advice.",
    labPanel: "Lab panel",
    labSubtitle: "Each result plotted against an example reference range",
    reference: "Reference",
    normal: "In range",
    highFlag: "High",
    lowFlag: "Low",
    normalCount: "in range",
    labContext: "Ranges are illustrative and vary by method and population.",
    kaplanMeier: "Kaplan–Meier",
    survivalSubtitle: "Estimated survival in two fictional research groups",
    cohortOne: "Group A",
    cohortTwo: "Group B",
    month: "Month",
    survival: "Survival",
    survivalDifference: "12-month estimate difference: {value} percentage points",
    survivalContext: "Fictional research example · no clinical inference",
    forestPlot: "Forest plot",
    forestSubtitle: "Effect estimates with 95% confidence intervals",
    hazardRatio: "Hazard ratio",
    confidenceInterval: "Confidence interval",
    nullValue: "Null value: 1",
    crossingIntervals: "{count} of {total} intervals cross the null",
    forestContext: "Studies and estimates are entirely fictional.",
    studyA: "Study A",
    studyB: "Study B",
    studyC: "Study C",
    hba1c: "Hemoglobin A1c",
    ldl: "LDL cholesterol",
    hemoglobin: "Hemoglobin",
    creatinine: "Creatinine",
  },
  zh: {
    navigation: "临床图表",
    eyebrow: "健康数据工作室",
    demoData: "虚构数据",
    title: "临床图表",
    intro: "以临床图表方式展示健康数据示例，包含参考范围、时间事件和根据数据计算的摘要。",
    disclaimer: "本页中的人物和测量数据均为虚构。图表仅用于界面演示，不构成诊断或治疗建议。",
    heartRate: "心率",
    dayShift: "每小时 · 日间班次",
    latest: "最新读数",
    inRange: "在范围内",
    outOfRange: "超出范围",
    aboveTarget: "高于目标",
    normalRange: "常见范围 60–100",
    fever: "发热",
    medication: "对乙酰氨基酚",
    peakAt: "于 {time} 达到峰值 {value} 次/分",
    shiftContext: "07:00 至 18:00 · 虚构个体",
    glucoseProfile: "葡萄糖曲线",
    glucoseSubtitle: "全天中位数与百分位范围",
    median: "中位数",
    percentileBand: "第 10–90 百分位",
    glucoseLatest: "最新中位数",
    glucoseContext: "示例范围 70–180 mg/dL · 虚构日数据",
    ambulatoryPressure: "动态血压",
    pressureSubtitle: "收缩压至舒张压范围 · 24 小时",
    systolic: "收缩压",
    diastolic: "舒张压",
    night: "夜间",
    day: "白天",
    nightDip: "夜间收缩压下降 {value}%",
    pressureContext: "平均值根据示例读数计算。",
    timeInRange: "目标范围内时间",
    timeInRangeSubtitle: "示例数据在三个区间内的时间分布",
    low: "偏低",
    high: "偏高",
    targetMet: "达到示例目标",
    targetMissed: "低于示例目标",
    targetCaption: "示例目标：至少 70%",
    timeInRangeContext: "示例范围 70–180 mg/dL；并非临床建议。",
    labPanel: "化验结果",
    labSubtitle: "每项结果均标注在示例参考范围上",
    reference: "参考范围",
    normal: "范围内",
    highFlag: "偏高",
    lowFlag: "偏低",
    normalCount: "范围内",
    labContext: "参考范围仅作示意，并因检测方法和人群而异。",
    kaplanMeier: "Kaplan–Meier 生存曲线",
    survivalSubtitle: "两个虚构研究组的生存率估计",
    cohortOne: "A 组",
    cohortTwo: "B 组",
    month: "月份",
    survival: "生存率",
    survivalDifference: "12 个月估计差异：{value} 个百分点",
    survivalContext: "虚构研究示例 · 不作临床推断",
    forestPlot: "森林图",
    forestSubtitle: "效应估计值及 95% 置信区间",
    hazardRatio: "风险比",
    confidenceInterval: "置信区间",
    nullValue: "无效值：1",
    crossingIntervals: "{count}/{total} 个区间跨越无效值",
    forestContext: "研究和估计值均为虚构。",
    studyA: "研究 A",
    studyB: "研究 B",
    studyC: "研究 C",
    hba1c: "糖化血红蛋白 A1c",
    ldl: "低密度脂蛋白胆固醇",
    hemoglobin: "血红蛋白",
    creatinine: "肌酐",
  },
  ar: {
    navigation: "المخططات السريرية",
    eyebrow: "استوديو البيانات الصحية",
    demoData: "بيانات خيالية",
    title: "المخططات السريرية",
    intro: "أمثلة لعرض البيانات الصحية بأسلوب سريري، مع النطاقات المرجعية وأحداث الخط الزمني وملخصات محسوبة من البيانات.",
    disclaimer: "جميع الأشخاص والقياسات هنا خيالية. هذه الأمثلة لعرض الواجهة فقط وليست إرشادات للتشخيص أو العلاج.",
    heartRate: "معدل ضربات القلب",
    dayShift: "كل ساعة · فترة النهار",
    latest: "أحدث قراءة",
    inRange: "ضمن النطاق",
    outOfRange: "خارج النطاق",
    aboveTarget: "أعلى من الهدف",
    normalRange: "النطاق المعتاد 60–100",
    fever: "حمّى",
    medication: "باراسيتامول",
    peakAt: "بلغت الذروة {value} نبضة/دقيقة عند {time}",
    shiftContext: "من 07:00 إلى 18:00 · شخص خيالي",
    glucoseProfile: "ملف الغلوكوز",
    glucoseSubtitle: "الوسيط ونطاق المئينات خلال اليوم",
    median: "الوسيط",
    percentileBand: "المئين 10–90",
    glucoseLatest: "أحدث وسيط",
    glucoseContext: "نطاق توضيحي 70–180 mg/dL · بيانات يومية خيالية",
    ambulatoryPressure: "ضغط الدم المتنقل",
    pressureSubtitle: "نطاق الانقباضي إلى الانبساطي · 24 ساعة",
    systolic: "انقباضي",
    diastolic: "انبساطي",
    night: "الليل",
    day: "النهار",
    nightDip: "انخفاض الانقباضي الليلي {value}٪",
    pressureContext: "حُسبت المتوسطات من القراءات التوضيحية.",
    timeInRange: "الوقت ضمن النطاق",
    timeInRangeSubtitle: "توزيع الوقت التوضيحي على ثلاثة نطاقات",
    low: "منخفض",
    high: "مرتفع",
    targetMet: "تحقق الهدف التوضيحي",
    targetMissed: "أقل من الهدف التوضيحي",
    targetCaption: "الهدف التوضيحي: 70٪ على الأقل",
    timeInRangeContext: "النطاق التوضيحي 70–180 mg/dL؛ وليس نصيحة سريرية.",
    labPanel: "لوحة التحاليل",
    labSubtitle: "كل نتيجة موضحة على نطاق مرجعي افتراضي",
    reference: "النطاق المرجعي",
    normal: "ضمن النطاق",
    highFlag: "مرتفع",
    lowFlag: "منخفض",
    normalCount: "ضمن النطاق",
    labContext: "النطاقات توضيحية وتختلف باختلاف الطريقة والسكان.",
    kaplanMeier: "منحنى كابلان–ماير",
    survivalSubtitle: "تقدير البقاء لمجموعتين بحثيتين خياليتين",
    cohortOne: "المجموعة A",
    cohortTwo: "المجموعة B",
    month: "الشهر",
    survival: "البقاء",
    survivalDifference: "فرق تقدير 12 شهرًا: {value} نقطة مئوية",
    survivalContext: "مثال بحثي خيالي · دون استنتاج سريري",
    forestPlot: "مخطط الغابة",
    forestSubtitle: "تقديرات الأثر مع فواصل ثقة 95٪",
    hazardRatio: "نسبة المخاطر",
    confidenceInterval: "فاصل الثقة",
    nullValue: "القيمة المحايدة: 1",
    crossingIntervals: "{count} من {total} فواصل تتقاطع مع القيمة المحايدة",
    forestContext: "الدراسات والتقديرات خيالية بالكامل.",
    studyA: "الدراسة A",
    studyB: "الدراسة B",
    studyC: "الدراسة C",
    hba1c: "الهيموغلوبين السكري A1c",
    ldl: "كوليسترول LDL",
    hemoglobin: "الهيموغلوبين",
    creatinine: "الكرياتينين",
  },
}

const HEART_NORMAL = { low: 60, high: 100 }
const GLUCOSE_RANGE = { low: 70, high: 180 }
const TIME_IN_RANGE_TARGET = 70

const heartReadings = [
  { time: "07:00", value: 68 },
  { time: "08:00", value: 72 },
  { time: "09:00", value: 84 },
  { time: "10:00", value: 91 },
  { time: "11:00", value: 86 },
  { time: "12:00", value: 75 },
  { time: "13:00", value: 78 },
  { time: "14:00", value: 82 },
  { time: "15:00", value: 76 },
  { time: "16:00", value: 80 },
  { time: "17:00", value: 74 },
  { time: "18:00", value: 75 },
]

const glucoseReadings = [
  { time: "00:00", low: 88, band: 24, median: 100 },
  { time: "04:00", low: 82, band: 22, median: 97 },
  { time: "08:00", low: 92, band: 36, median: 111 },
  { time: "12:00", low: 105, band: 48, median: 129 },
  { time: "16:00", low: 101, band: 44, median: 124 },
  { time: "20:00", low: 94, band: 31, median: 115 },
]

const pressureReadings = [
  { time: "00:00", systolic: 122, diastolic: 72 },
  { time: "03:00", systolic: 116, diastolic: 68 },
  { time: "06:00", systolic: 119, diastolic: 70 },
  { time: "09:00", systolic: 132, diastolic: 82 },
  { time: "12:00", systolic: 138, diastolic: 86 },
  { time: "15:00", systolic: 130, diastolic: 78 },
  { time: "18:00", systolic: 126, diastolic: 76 },
  { time: "22:00", systolic: 112, diastolic: 66 },
]
const nightPressureIndices = new Set([0, 1, 2, 7])

function getSystolicNightDip(): number {
  const nightReadings = pressureReadings.filter((_, index) => nightPressureIndices.has(index))
  const dayReadings = pressureReadings.filter((_, index) => !nightPressureIndices.has(index))
  const nightAverage = nightReadings.reduce((total, reading) => total + reading.systolic, 0) / nightReadings.length
  const dayAverage = dayReadings.reduce((total, reading) => total + reading.systolic, 0) / dayReadings.length
  return Math.round(((dayAverage - nightAverage) / dayAverage) * 100)
}

const timeDistribution = { low: 6, inRange: 74, high: 20 }

const survivalReadings = [
  { month: 0, cohortOne: 100, cohortTwo: 100 },
  { month: 2, cohortOne: 98, cohortTwo: 99 },
  { month: 4, cohortOne: 94, cohortTwo: 96 },
  { month: 6, cohortOne: 91, cohortTwo: 93 },
  { month: 8, cohortOne: 88, cohortTwo: 90 },
  { month: 10, cohortOne: 85, cohortTwo: 87 },
  { month: 12, cohortOne: 82, cohortTwo: 86 },
]

const forestReadings = [
  { label: "studyA", effect: 0.72, low: 0.54, high: 0.96 },
  { label: "studyB", effect: 1.05, low: 0.78, high: 1.42 },
  { label: "studyC", effect: 0.88, low: 0.61, high: 1.27 },
] as const

const bloodTests = [
  { label: "hba1c", value: 6.4, unit: "%", low: 4.0, high: 6.5 },
  { label: "ldl", value: 102, unit: "mg/dL", low: 0, high: 100 },
  { label: "hemoglobin", value: 13.4, unit: "g/dL", low: 12.0, high: 16.0 },
  { label: "creatinine", value: 0.9, unit: "mg/dL", low: 0.6, high: 1.2 },
] as const

type StatusTone = "ok" | "alert" | "info"

function StatusBadge({ tone, children }: { tone: StatusTone; children: string }) {
  const Icon = tone === "ok" ? Check : tone === "alert" ? TriangleAlert : Info
  return (
    <span className={`clinical-status is-${tone}`}>
      <Icon size={13} aria-hidden="true" />
      {children}
    </span>
  )
}

function ChartCard({
  icon: Icon,
  title,
  subtitle,
  value,
  unit,
  status,
  tone,
  footerTitle,
  footerNote,
  children,
}: {
  icon: LucideIcon
  title: string
  subtitle: string
  value: string
  unit?: string
  status: string
  tone: StatusTone
  footerTitle: string
  footerNote: string
  children: ReactNode
}) {
  return (
    <article className="clinical-chart-card">
      <header className="clinical-chart-header">
        <div className="clinical-chart-title">
          <span className="clinical-chart-icon"><Icon size={17} aria-hidden="true" /></span>
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
        </div>
        <div className="clinical-chart-readout">
          <span>{value}<small>{unit ? ` ${unit}` : ""}</small></span>
          <StatusBadge tone={tone}>{status}</StatusBadge>
        </div>
      </header>
      <div className="clinical-chart-plot">{children}</div>
      <footer className="clinical-chart-footer">
        <strong><TrendingUp size={14} aria-hidden="true" />{footerTitle}</strong>
        <span>{footerNote}</span>
      </footer>
    </article>
  )
}

function BpRangeChart({
  copy,
  number,
}: {
  copy: ClinicalChartCopy
  number: (value: number) => string
}) {
  const width = 820
  const height = 250
  const left = 43
  const right = 806
  const top = 18
  const bottom = 205
  const y = (value: number) => bottom - ((value - 40) / 140) * (bottom - top)
  const x = (index: number) => left + index * ((right - left) / (pressureReadings.length - 1))
  const nightSegments = [
    { start: 0, end: 2 },
    { start: 7, end: 7 },
  ]

  return (
    <>
      <svg className="clinical-svg-chart bp-range-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={copy.pressureSubtitle}>
        {nightSegments.map(({ start, end }) => {
          const startX = start === 0 ? left : x(start) - 13
          const endX = end === pressureReadings.length - 1 ? right : x(end) + 13
          return <rect key={start} x={startX} y={top} width={endX - startX} height={bottom - top} rx="5" className="chart-night-band" />
        })}
        {[60, 90, 120, 150, 180].map((tick) => (
          <g key={tick}>
            <line x1={left} x2={right} y1={y(tick)} y2={y(tick)} className="chart-grid-line" />
            <text x={left - 8} y={y(tick) + 4} textAnchor="end" className="chart-axis-text">{number(tick)}</text>
          </g>
        ))}
        {pressureReadings.map((reading, index) => {
          const pointX = x(index)
          const isNight = nightPressureIndices.has(index)
          const rangeColor = isNight ? "var(--chart-2)" : "var(--chart-1)"
          return (
            <g key={reading.time}>
              <line x1={pointX} x2={pointX} y1={y(reading.systolic)} y2={y(reading.diastolic)} stroke={rangeColor} strokeWidth="5" strokeLinecap="round" />
              <line x1={pointX - 6} x2={pointX + 6} y1={y(reading.systolic)} y2={y(reading.systolic)} stroke={rangeColor} strokeWidth="2" />
              <line x1={pointX - 6} x2={pointX + 6} y1={y(reading.diastolic)} y2={y(reading.diastolic)} stroke={rangeColor} strokeWidth="2" />
              <text x={pointX} y={bottom + 19} textAnchor="middle" className="chart-axis-text">{reading.time}</text>
            </g>
          )
        })}
        <text x={left} y={height - 5} className="chart-axis-text">{copy.systolic} / {copy.diastolic} · mmHg</text>
      </svg>
      <div className="clinical-chart-legend">
        <span><i className="legend-dot is-primary" />{copy.day}</span>
        <span><i className="legend-dot is-secondary" />{copy.night}</span>
        <span><span className="legend-range" />{copy.systolic} / {copy.diastolic}</span>
      </div>
    </>
  )
}

function LabRangePlot({ copy, locale, number }: { copy: ClinicalChartCopy; locale: Locale; number: (value: number) => string }) {
  const normalCount = bloodTests.filter(({ value, low, high }) => value >= low && value <= high).length
  const formatValue = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })

  return (
    <div className="lab-range-list">
      {bloodTests.map(({ label, value, unit, low, high }) => {
        const status = value < low ? "low" : value > high ? "high" : "normal"
        const position = Math.max(0, Math.min(100, ((value - low) / (high - low)) * 100))
        const valueLabel = formatValue.format(value)
        const statusLabel = status === "high" ? copy.highFlag : status === "low" ? copy.lowFlag : copy.normal
        return (
          <div className="lab-range-row" key={label}>
            <div className="lab-range-top">
              <strong>{copy[label]}</strong>
              <span className={`lab-result is-${status}`}>
                {valueLabel} <small>{unit}</small>
                {status !== "normal" && <b>{status === "high" ? "H" : "L"}</b>}
              </span>
            </div>
            <div
              className="lab-range-track"
              role="img"
              aria-label={`${copy[label]}: ${valueLabel} ${unit}; ${copy.reference} ${number(low)}–${number(high)} ${unit}; ${statusLabel}`}
            >
              <span className="lab-reference-band" />
              <span className={`lab-result-marker is-${status}`} style={{ insetInlineStart: `${position}%` }} />
            </div>
            <div className="lab-range-labels">
              <span>{number(low)} {unit}</span>
              <span>{copy.reference}</span>
              <span>{number(high)} {unit}</span>
            </div>
            <span className="sr-only">{statusLabel}</span>
          </div>
        )
      })}
      <div className="lab-summary"><Check size={14} aria-hidden="true" />{number(normalCount)} / {number(bloodTests.length)} {copy.normalCount}</div>
    </div>
  )
}

function ForestPlot({ copy, number }: { copy: ClinicalChartCopy; number: (value: number) => string }) {
  const width = 760
  const height = 222
  const plotLeft = 145
  const plotRight = 650
  const scale = (value: number) => plotLeft + ((value - 0.5) / 1.0) * (plotRight - plotLeft)
  const names = { studyA: copy.studyA, studyB: copy.studyB, studyC: copy.studyC }
  const ticks = [0.5, 0.75, 1, 1.25, 1.5]

  return (
    <>
      <div className="forest-scroll">
        <svg className="clinical-svg-chart forest-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${copy.forestSubtitle}. ${copy.nullValue}`}>
          <line x1={scale(1)} x2={scale(1)} y1="20" y2="174" className="chart-null-line" />
          {forestReadings.map((reading, index) => {
            const rowY = 48 + index * 51
            return (
              <g key={reading.label}>
                <text x={plotLeft - 15} y={rowY + 4} textAnchor="end" className="forest-study-label">{names[reading.label]}</text>
                <line x1={scale(reading.low)} x2={scale(reading.high)} y1={rowY} y2={rowY} className="forest-ci-line" />
                <line x1={scale(reading.low)} x2={scale(reading.low)} y1={rowY - 5} y2={rowY + 5} className="forest-ci-cap" />
                <line x1={scale(reading.high)} x2={scale(reading.high)} y1={rowY - 5} y2={rowY + 5} className="forest-ci-cap" />
                <circle cx={scale(reading.effect)} cy={rowY} r="5" className="forest-estimate" />
                <text x={plotRight + 16} y={rowY + 4} className="forest-value-label">
                  {number(reading.effect)} ({number(reading.low)}–{number(reading.high)})
                </text>
              </g>
            )
          })}
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={scale(tick)} x2={scale(tick)} y1="177" y2="183" className="chart-axis-tick" />
              <text x={scale(tick)} y="199" textAnchor="middle" className="chart-axis-text">{number(tick)}</text>
            </g>
          ))}
          <line x1={plotLeft} x2={plotRight} y1="177" y2="177" className="chart-axis-line" />
        </svg>
      </div>
    </>
  )
}

export default function ClinicalCharts({ locale }: { locale: Locale }) {
  const copy = chartCopy[locale]
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr"
  const number = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value)
  const latestHeartRate = heartReadings.at(-1)!
  const heartPeak = heartReadings.reduce((peak, reading) => reading.value > peak.value ? reading : peak)
  const latestGlucose = glucoseReadings.at(-1)!.median
  const inRange = latestHeartRate.value >= HEART_NORMAL.low && latestHeartRate.value <= HEART_NORMAL.high
  const glucoseInRange = latestGlucose >= GLUCOSE_RANGE.low && latestGlucose <= GLUCOSE_RANGE.high
  const inRangePercent = timeDistribution.inRange
  const twelveMonthDifference = Math.abs(
    survivalReadings.at(-1)!.cohortTwo - survivalReadings.at(-1)!.cohortOne,
  )
  const labNormalCount = bloodTests.filter(({ value, low, high }) => value >= low && value <= high).length
  const forestCrossings = forestReadings.filter(({ low, high }) => low <= 1 && high >= 1).length

  return (
    <section className="clinical-charts-page" dir={direction}>
      <header className="clinical-page-heading">
        <div>
          <div className="clinical-page-eyebrow"><span />{copy.eyebrow}</div>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
        <span className="clinical-demo-pill"><Microscope size={15} aria-hidden="true" />{copy.demoData}</span>
      </header>

      <div className="clinical-chart-grid">
        <ChartCard
          icon={Activity}
          title={copy.heartRate}
          subtitle={copy.dayShift}
          value={number(latestHeartRate.value)}
          unit="bpm"
          status={inRange ? copy.inRange : copy.outOfRange}
          tone={inRange ? "ok" : "alert"}
          footerTitle={copy.peakAt.replace("{value}", number(heartPeak.value)).replace("{time}", heartPeak.time)}
          footerNote={copy.shiftContext}
        >
          <div className="clinical-rechart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={heartReadings} margin={{ top: 16, right: 12, bottom: 4, left: -12 }}>
                <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 5" vertical={false} />
                <ReferenceArea y1={HEART_NORMAL.low} y2={HEART_NORMAL.high} fill="var(--muted-foreground)" fillOpacity={0.09} />
                <XAxis dataKey="time" tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis domain={[45, 115]} ticks={[50, 65, 80, 95, 110]} tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--surface)", borderColor: "var(--border-soft)", borderRadius: 10, color: "var(--ink)", fontSize: 11 }}
                  labelStyle={{ color: "var(--subtle)" }}
                  formatter={(value) => [`${number(Number(value))} bpm`, copy.heartRate]}
                />
                <ReferenceLine y={HEART_NORMAL.low} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                <ReferenceLine y={HEART_NORMAL.high} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                <ReferenceLine x="08:00" stroke="var(--chart-3)" strokeDasharray="3 4" label={{ value: copy.fever, position: "insideTopLeft", fill: "var(--ink)", fontSize: 9 }} />
                <ReferenceLine x="11:00" stroke="var(--chart-2)" strokeDasharray="3 4" label={{ value: copy.medication, position: "insideTopLeft", fill: "var(--ink)", fontSize: 9 }} />
                <Line type="monotone" dataKey="value" name={copy.heartRate} stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--surface)", strokeWidth: 2 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="clinical-chart-legend">
            <span><i className="legend-line is-primary" />{copy.heartRate}</span>
            <span><i className="legend-range" />{copy.normalRange}</span>
            <span><Clock3 size={12} aria-hidden="true" />{copy.fever} · {copy.medication}</span>
          </div>
        </ChartCard>

        <ChartCard
          icon={Activity}
          title={copy.glucoseProfile}
          subtitle={copy.glucoseSubtitle}
          value={number(latestGlucose)}
          unit="mg/dL"
          status={glucoseInRange ? copy.inRange : copy.outOfRange}
          tone={glucoseInRange ? "ok" : "alert"}
          footerTitle={copy.glucoseLatest}
          footerNote={copy.glucoseContext}
        >
          <div className="clinical-rechart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={glucoseReadings} margin={{ top: 12, right: 12, bottom: 4, left: -12 }}>
                <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 5" vertical={false} />
                <ReferenceArea y1={GLUCOSE_RANGE.low} y2={GLUCOSE_RANGE.high} fill="var(--muted-foreground)" fillOpacity={0.07} />
                <XAxis dataKey="time" tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis domain={[50, 200]} ticks={[50, 100, 150, 200]} tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--surface)", borderColor: "var(--border-soft)", borderRadius: 10, color: "var(--ink)", fontSize: 11 }}
                  labelStyle={{ color: "var(--subtle)" }}
                  formatter={(value, name) => [`${number(Number(value))} mg/dL`, String(name)]}
                />
                <Area dataKey="low" stackId="percentile" stroke="none" fill="transparent" isAnimationActive={false} />
                <Area dataKey="band" stackId="percentile" name={copy.percentileBand} stroke="none" fill="var(--chart-2)" fillOpacity={0.18} isAnimationActive={false} />
                <Line type="monotone" dataKey="median" name={copy.median} stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--surface)", strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="clinical-chart-legend">
            <span><i className="legend-line is-primary" />{copy.median}</span>
            <span><i className="legend-band" />{copy.percentileBand}</span>
            <span><i className="legend-range" />{number(GLUCOSE_RANGE.low)}–{number(GLUCOSE_RANGE.high)} mg/dL</span>
          </div>
        </ChartCard>

        <ChartCard
          icon={Activity}
          title={copy.ambulatoryPressure}
          subtitle={copy.pressureSubtitle}
          value={`${number(pressureReadings.at(-1)!.systolic)}/${number(pressureReadings.at(-1)!.diastolic)}`}
          unit="mmHg"
          status={copy.night}
          tone="info"
          footerTitle={copy.nightDip.replace("{value}", number(getSystolicNightDip()))}
          footerNote={copy.pressureContext}
        >
          <BpRangeChart copy={copy} number={number} />
        </ChartCard>

        <ChartCard
          icon={Activity}
          title={copy.timeInRange}
          subtitle={copy.timeInRangeSubtitle}
          value={`${number(inRangePercent)}%`}
          status={inRangePercent >= TIME_IN_RANGE_TARGET ? copy.targetMet : copy.targetMissed}
          tone={inRangePercent >= TIME_IN_RANGE_TARGET ? "ok" : "alert"}
          footerTitle={copy.targetCaption}
          footerNote={copy.timeInRangeContext}
        >
          <div className="tir-chart-wrap">
            <div className="tir-chart-labels">
              <span>{copy.low} <strong>{number(timeDistribution.low)}%</strong></span>
              <span>{copy.inRange} <strong>{number(timeDistribution.inRange)}%</strong></span>
              <span>{copy.high} <strong>{number(timeDistribution.high)}%</strong></span>
            </div>
            <div className="clinical-rechart tir-rechart" role="img" aria-label={`${copy.low} ${number(timeDistribution.low)}%, ${copy.inRange} ${number(timeDistribution.inRange)}%, ${copy.high} ${number(timeDistribution.high)}%`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{ name: copy.timeInRange, ...timeDistribution }]} layout="vertical" margin={{ top: 5, right: 1, bottom: 5, left: 1 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis type="category" dataKey="name" hide />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--surface)", borderColor: "var(--border-soft)", borderRadius: 10, color: "var(--ink)", fontSize: 11 }}
                    formatter={(value, name) => [`${number(Number(value))}%`, name === "low" ? copy.low : name === "inRange" ? copy.inRange : copy.high]}
                  />
                  <Bar dataKey="low" name={copy.low} stackId="time" fill="var(--chart-3)" radius={[7, 0, 0, 7]} />
                  <Bar dataKey="inRange" name={copy.inRange} stackId="time" fill="var(--chart-1)" />
                  <Bar dataKey="high" name={copy.high} stackId="time" fill="var(--chart-2)" radius={[0, 7, 7, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="tir-scale"><span>0%</span><span>100%</span></div>
          </div>
        </ChartCard>

        <ChartCard
          icon={Microscope}
          title={copy.labPanel}
          subtitle={copy.labSubtitle}
          value={`${number(labNormalCount)}/${number(bloodTests.length)}`}
          status={labNormalCount === bloodTests.length ? copy.normal : copy.highFlag}
          tone={labNormalCount === bloodTests.length ? "ok" : "alert"}
          footerTitle={`${number(labNormalCount)} / ${number(bloodTests.length)} ${copy.normalCount}`}
          footerNote={copy.labContext}
        >
          <LabRangePlot copy={copy} locale={locale} number={number} />
        </ChartCard>

        <ChartCard
          icon={TrendingUp}
          title={copy.kaplanMeier}
          subtitle={copy.survivalSubtitle}
          value={`${number(survivalReadings.at(-1)!.cohortTwo)}%`}
          status={copy.cohortTwo}
          tone="info"
          footerTitle={copy.survivalDifference.replace("{value}", number(twelveMonthDifference))}
          footerNote={copy.survivalContext}
        >
          <div className="clinical-rechart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={survivalReadings} margin={{ top: 12, right: 12, bottom: 4, left: -12 }}>
                <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="month" type="number" domain={[0, 12]} ticks={[0, 2, 4, 6, 8, 10, 12]} tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} label={{ value: copy.month, position: "insideBottom", offset: -2, fill: "var(--subtle)", fontSize: 10 }} />
                <YAxis domain={[70, 100]} ticks={[70, 80, 90, 100]} tickFormatter={(value) => `${number(Number(value))}%`} tick={{ fill: "var(--subtle)", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--surface)", borderColor: "var(--border-soft)", borderRadius: 10, color: "var(--ink)", fontSize: 11 }}
                  labelStyle={{ color: "var(--subtle)" }}
                  labelFormatter={(value) => `${copy.month} ${number(Number(value))}`}
                  formatter={(value, name) => [`${number(Number(value))}%`, String(name)]}
                />
                <Line type="stepAfter" dataKey="cohortOne" name={copy.cohortOne} stroke="var(--chart-1)" strokeWidth={2.5} dot={false} />
                <Line type="stepAfter" dataKey="cohortTwo" name={copy.cohortTwo} stroke="var(--chart-2)" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="clinical-chart-legend">
            <span><i className="legend-line is-primary" />{copy.cohortOne}</span>
            <span><i className="legend-line is-secondary" />{copy.cohortTwo}</span>
            <span>{copy.survival}</span>
          </div>
        </ChartCard>

        <ChartCard
          icon={TrendingUp}
          title={copy.forestPlot}
          subtitle={copy.forestSubtitle}
          value={`${copy.hazardRatio} 0.72–1.05`}
          status={copy.confidenceInterval}
          tone="info"
          footerTitle={copy.crossingIntervals.replace("{count}", number(forestCrossings)).replace("{total}", number(forestReadings.length))}
          footerNote={copy.forestContext}
        >
          <ForestPlot copy={copy} number={number} />
          <div className="forest-axis-caption">{copy.hazardRatio} · {copy.nullValue}</div>
        </ChartCard>
      </div>

      <footer className="clinical-disclaimer">
        <Info size={16} aria-hidden="true" />
        <p>{copy.disclaimer}</p>
      </footer>
    </section>
  )
}
