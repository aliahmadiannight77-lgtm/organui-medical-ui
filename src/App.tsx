import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Capacitor, registerPlugin } from "@capacitor/core"
import {
  Activity,
  ArrowUpLeft,
  AudioLines,
  Bone,
  BookOpen,
  Bookmark,
  Brain,
  Check,
  ChevronDown,
  CircleDot,
  Dna,
  Eye,
  Filter,
  HeartPulse,
  History,
  Languages,
  Layers3,
  Leaf,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Microscope,
  Move3D,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Shuffle,
  Download,
  X,
  Venus,
  Wind,
} from "lucide-react"
import type { OrganModel, OrganStructure, OrganView } from "@/components/organ-viewer"
import {
  anatomyCatalog,
  getAnatomyComponent,
  getAnatomyModel,
  type AnatomyEntry,
} from "@/lib/anatomy"
import {
  getDirection,
  getMessage,
  localeOptions,
  messages,
  themes,
  type Locale,
  type MessageKey,
  type Theme,
} from "@/lib/i18n"

const AppUpdater = registerPlugin<{
  getVersion(): Promise<{ version: string; versionCode: number }>
  downloadAndInstall(options: { url: string }): Promise<{ status: "permission-required" | "downloading" | "install-opened" | "failed" }>
}>("AppUpdater")
const ClinicalCharts = lazy(() => import("@/components/clinical-charts"))

function versionFromTag(tag: string): number[] {
  const parts = tag.match(/\d+(?:\.\d+)*/)?.[0].split(".").map(Number) ?? []
  return parts
}

function isNewerVersion(current: number[], latest: number[]): boolean {
  const length = Math.max(current.length, latest.length)
  for (let index = 0; index < length; index += 1) {
    const difference = (latest[index] ?? 0) - (current[index] ?? 0)
    if (difference !== 0) return difference > 0
  }
  return false
}

const defaultLocale: Locale = "fa"
const defaultTheme: Theme = "clinic"
const localeStorageKey = "organui.locale"
const themeStorageKey = "organui.theme"
const favoriteStorageKey = "organui.favorites"
const lastOrganStorageKey = "organui.lastOrgan"
const recentOrgansStorageKey = "organui.recentOrgans"
const quizBestScoreStorageKey = "organui.quizBestScore"
const consentStorageKey = "organui.onboardingAccepted"
const themeSwatches: Record<Theme, string> = {
  clinic: "#176f68",
  ocean: "#147fa2",
  forest: "#3d8157",
  rose: "#a84d75",
  violet: "#725ba8",
  amber: "#9b6b18",
  midnight: "#52b7a3",
  slate: "#8aa7d8",
  mint: "#23836a",
  coral: "#c65e49",
  contrast: "#ffff00",
  graphite: "#b69af2",
}

const heartLabels: Record<string, MessageKey> = {
  "right-atrium": "rightAtrium",
  "left-atrium": "leftAtrium",
  "ventricular-wall": "ventricularWall",
  "right-ventricle": "rightVentricle",
  "left-ventricle": "leftVentricle",
  "ascending-aorta": "ascendingAorta",
  "aortic-arch": "aorticArch",
  "pulmonary-trunk": "pulmonaryTrunk",
  "superior-vena-cava": "superiorVenaCava",
  "left-coronary": "leftCoronary",
  "right-coronary": "rightCoronary",
}

const heartDescriptionLabels: Record<string, MessageKey> = {
  "right-atrium": "descRightAtrium",
  "left-atrium": "descLeftAtrium",
  "ventricular-wall": "descVentricularWall",
  "right-ventricle": "descRightVentricle",
  "left-ventricle": "descLeftVentricle",
  "ascending-aorta": "descAscendingAorta",
  "aortic-arch": "descAorticArch",
  "pulmonary-trunk": "descPulmonaryTrunk",
  "superior-vena-cava": "descSuperiorVenaCava",
  "left-coronary": "descLeftCoronary",
  "right-coronary": "descRightCoronary",
}

const heartGroupLabels: Record<string, MessageKey> = {
  "Heart walls": "groupHeartWalls",
  "Ventricular cavities": "groupVentricularCavities",
  "Great vessels": "groupGreatVessels",
  "Coronary arteries": "groupCoronaryArteries",
}

const viewLabels: Record<string, MessageKey> = {
  Anterior: "anterior",
  Posterior: "posterior",
  "Left lateral": "leftLateral",
  "Right lateral": "rightLateral",
  Superior: "superiorView",
  Inferior: "inferiorView",
}

function localizedStructureDisplayName(
  structure: OrganStructure,
  organId: AnatomyEntry["id"],
  index: number,
  locale: Locale,
  t: (key: MessageKey) => string,
  formatNumber: (value: number) => string,
) {
  const labelKey = organId === "heart" ? heartLabels[structure.id] : undefined
  if (labelKey) return t(labelKey)
  if (locale === "en") return structure.label
  return `${t("localizedPart")} ${formatNumber(index + 1)}`
}

function localizedStructureDescription(
  structure: OrganStructure,
  organName: string,
  localizedName: string,
  locale: Locale,
  descriptionKey: MessageKey | undefined,
  t: (key: MessageKey) => string,
) {
  if (descriptionKey) return t(descriptionKey)
  if (locale === "en") return structure.description ?? t("noStructureDescription")
  return t("structureDescriptionFallback")
    .replaceAll("{structure}", localizedName)
    .replaceAll("{organ}", organName)
}

function localizedStructureGroup(
  group: string,
  organId: AnatomyEntry["id"],
  locale: Locale,
  t: (key: MessageKey) => string,
) {
  if (locale === "en") return group
  const labelKey = organId === "heart" ? heartGroupLabels[group] : undefined
  return labelKey ? t(labelKey) : null
}

const categoryIcons = {
  endocrine: Activity,
  digestive: Leaf,
  urinary: Layers3,
  nervous: Brain,
  circulatory: HeartPulse,
  respiratory: Wind,
  sensory: Eye,
  musculoskeletal: Bone,
  reproductive: Venus,
  integumentary: Sparkles,
  cellular: Dna,
  immune: ShieldCheck,
} as const

function isLocale(value: string | null): value is Locale {
  return value !== null && Object.hasOwn(messages, value)
}

function isTheme(value: string | null): value is Theme {
  return value !== null && themes.some((theme) => theme === value)
}

function getStoredLocale(): Locale {
  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(localeStorageKey)
  } catch {
    stored = null
  }
  if (isLocale(stored)) return stored
  const preferred = navigator.language.toLowerCase()
  if (preferred.startsWith("fa")) return "fa"
  if (preferred.startsWith("ar")) return "ar"
  if (preferred.startsWith("zh")) return "zh"
  return defaultLocale
}

function getStoredTheme(): Theme {
  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(themeStorageKey)
  } catch {
    stored = null
  }
  return isTheme(stored) ? stored : defaultTheme
}

function getStoredFavorites(): Set<string> {
  let parsed: unknown = []
  try {
    const raw = window.localStorage.getItem(favoriteStorageKey)
    parsed = raw ? JSON.parse(raw) : []
  } catch {
    try {
      window.localStorage.removeItem(favoriteStorageKey)
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }
  if (!Array.isArray(parsed)) return new Set()
  const ids = new Set<string>(anatomyCatalog.map(({ id }) => id))
  return new Set(
    parsed.filter(
      (value): value is string => typeof value === "string" && ids.has(value),
    ),
  )
}

function getStoredOrgan(): AnatomyEntry {
  const requested = new URLSearchParams(window.location.search).get("organ")
  let stored = requested
  if (!stored) {
    try {
      stored = window.localStorage.getItem(lastOrganStorageKey)
    } catch {
      stored = null
    }
  }
  const organ = anatomyCatalog.find(({ id }) => id === stored)
    ?? anatomyCatalog.find(({ id }) => id === "heart")
  if (!organ) throw new Error("The OrganUI anatomy catalog does not include a heart model.")
  return organ
}

function getStoredRecentOrgans(): string[] {
  try {
    const raw = window.localStorage.getItem(recentOrgansStorageKey)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    const ids = new Set<string>(anatomyCatalog.map(({ id }) => id))
    return parsed.filter(
      (value): value is string => typeof value === "string" && ids.has(value),
    ).slice(0, 6)
  } catch {
    return []
  }
}

function getStoredQuizBestScore(): number {
  try {
    const score = Number(window.localStorage.getItem(quizBestScoreStorageKey))
    return Number.isSafeInteger(score) && score >= 0 ? score : 0
  } catch {
    return 0
  }
}

function shuffle<T>(values: readonly T[]): T[] {
  const shuffled = [...values]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const value = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = value
  }
  return shuffled
}

function organViewerCopy(locale: Locale, views: readonly OrganView[] = []) {
  const t = (key: MessageKey) => getMessage(locale, key)
  const localizedViews = Object.fromEntries(
    views.map(({ name }, index) => [
      name,
      viewLabels[name]
        ? t(viewLabels[name])
        : locale === "en"
          ? name
          : `${t("viewLabel")} ${new Intl.NumberFormat(locale).format(index + 1)}`,
    ]),
  )
  return {
    instructions: t("controlsHelp"),
    interactionHint: t("interactionHint"),
    loading: t("loading"),
    retry: t("tryAgain"),
    modelError: t("modelError"),
    viewControls: t("viewLabel"),
    viewLabel: t("viewLabel"),
    customView: t("customView"),
    zoomIn: t("zoomIn"),
    zoomOut: t("zoomOut"),
    resetView: t("resetView"),
    modelCredit: t("credit"),
    loadError: t("loadFailed"),
    webglError: t("webglUnavailable"),
    viewLabels: {
      ...Object.fromEntries(
        Object.entries(viewLabels).map(([name, key]) => [name, t(key)]),
      ),
      ...localizedViews,
    },
  }
}

function App() {
  const [locale, setLocale] = useState<Locale>(getStoredLocale)
  const [theme, setTheme] = useState<Theme>(getStoredTheme)
  const [activeSection, setActiveSection] = useState<"anatomy" | "charts">(() =>
    window.location.hash === "#clinical-charts" ? "charts" : "anatomy",
  )
  const [onboardingStep, setOnboardingStep] = useState<"language" | "terms" | null>(() => {
    try {
      return window.localStorage.getItem(consentStorageKey) === "true" ? null : "language"
    } catch {
      return "language"
    }
  })
  const [favorites, setFavorites] = useState<Set<string>>(getStoredFavorites)
  const [recentOrganIds, setRecentOrganIds] = useState<string[]>(() => {
    const initialOrganId = getStoredOrgan().id
    const storedRecents = getStoredRecentOrgans()
    return [
      initialOrganId,
      ...storedRecents.filter((id) => id !== initialOrganId),
    ].slice(0, 6)
  })
  const [selectedOrgan, setSelectedOrgan] = useState<AnatomyEntry>(getStoredOrgan)
  const initialOrgan = useRef(selectedOrgan)
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(null)
  const [structureSearch, setStructureSearch] = useState("")
  const [focusMode, setFocusMode] = useState(false)
  const [quizActive, setQuizActive] = useState(false)
  const [quizQuestionId, setQuizQuestionId] = useState<AnatomyEntry["id"] | null>(null)
  const [quizChoiceIds, setQuizChoiceIds] = useState<AnatomyEntry["id"][]>([])
  const [quizAnswerId, setQuizAnswerId] = useState<AnatomyEntry["id"] | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizBestScore, setQuizBestScore] = useState(getStoredQuizBestScore)
  const [shareStatus, setShareStatus] = useState<"shareCopied" | "shareFailed" | null>(null)
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [catalogFilter, setCatalogFilter] = useState<"all" | "favorites" | "recent">("all")
  const [openSettings, setOpenSettings] = useState<"language" | "theme" | null>(null)
  const [updateUrl, setUpdateUrl] = useState<string | null>(null)
  const [updateDismissed, setUpdateDismissed] = useState(false)
  const [latestVersion, setLatestVersion] = useState<string | null>(null)
  const [currentVersion, setCurrentVersion] = useState<string | null>(null)
  const [updateDownloading, setUpdateDownloading] = useState(false)
  const [updatePermissionRequired, setUpdatePermissionRequired] = useState(false)
  const [updateFailed, setUpdateFailed] = useState(false)
  const [updateSuccess, setUpdateSuccess] = useState<{ from: string; to: string } | null>(null)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [modelState, setModelState] = useState<{
    id: AnatomyEntry["id"]
    attempt: number
    model?: OrganModel
    error?: string
  } | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const settingsRef = useRef<HTMLDivElement>(null)

  const direction = getDirection(locale)
  const t = useCallback((key: MessageKey) => getMessage(locale, key), [locale])
  const formatNumber = useMemo(
    () => new Intl.NumberFormat(locale).format,
    [locale],
  )
  const ActiveOrgan = getAnatomyComponent(selectedOrgan)

  useEffect(() => {
    const syncSection = () => {
      setActiveSection(window.location.hash === "#clinical-charts" ? "charts" : "anatomy")
    }
    window.addEventListener("hashchange", syncSection)
    return () => window.removeEventListener("hashchange", syncSection)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : locale
    document.documentElement.dir = direction
    document.documentElement.dataset.theme = theme
    const title = activeSection === "charts" ? `${t("clinicalCharts")} · OrganUI` : t("documentTitle")
    const description = activeSection === "charts" ? t("clinicalChartsDescription") : t("documentDescription")
    document.title = title
    document.querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
    document.querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title)
    document.querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description)
    try {
      window.localStorage.setItem(localeStorageKey, locale)
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }, [activeSection, direction, locale, t, theme])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem(recentOrgansStorageKey, JSON.stringify(recentOrganIds))
    } catch {
      // Recent models remain available for the current session.
    }
  }, [recentOrganIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(quizBestScoreStorageKey, String(quizBestScore))
    } catch {
      // The best score remains available for the current session.
    }
  }, [quizBestScore])

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return

    let active = true
    const checkForUpdate = async () => {
      try {
        const [{ version }, release] = await Promise.all([
          AppUpdater.getVersion(),
          fetch("https://api.github.com/repos/aliahmadiannight77-lgtm/organui-medical-ui/releases/latest", {
            headers: { Accept: "application/vnd.github+json" },
            cache: "no-store",
          }).then((response) => {
            if (!response.ok) throw new Error("Unable to check for updates")
            return response.json() as Promise<{
              tag_name: string
              assets: Array<{ name: string; browser_download_url: string }>
            }>
          }),
        ])
        if (!active) return
        setCurrentVersion(version)

        try {
          const pendingUpdate = JSON.parse(window.localStorage.getItem("organui.pending-update") ?? "null") as
            | { from: string; to: string }
            | null
          if (
            pendingUpdate &&
            isNewerVersion(versionFromTag(pendingUpdate.from), versionFromTag(version)) &&
            !isNewerVersion(versionFromTag(version), versionFromTag(pendingUpdate.to))
          ) {
            setUpdateSuccess(pendingUpdate)
            window.localStorage.removeItem("organui.pending-update")
          }
        } catch {
          window.localStorage.removeItem("organui.pending-update")
        }

        const apk = release.assets.find(({ name }) => name === "app-debug.apk")
        if (!apk || !isNewerVersion(versionFromTag(version), versionFromTag(release.tag_name))) {
          setUpdateUrl(null)
          setLatestVersion(null)
          return
        }
        setLatestVersion(release.tag_name.replace(/^android-v/, "").replace(/^v/, ""))
        setUpdateUrl(apk.browser_download_url)
      } catch {
        if (active) setUpdateUrl(null)
      }
    }

    void checkForUpdate()
    const interval = window.setInterval(checkForUpdate, 60 * 1000)
    const onAppVisible = () => {
      if (document.visibilityState !== "visible") return
      void checkForUpdate()
    }
    document.addEventListener("visibilitychange", onAppVisible)
    window.addEventListener("focus", onAppVisible)
    return () => {
      active = false
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", onAppVisible)
      window.removeEventListener("focus", onAppVisible)
    }
  }, [])

  useEffect(() => {
    let active = true
    try {
      window.localStorage.setItem(lastOrganStorageKey, selectedOrgan.id)
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
    getAnatomyModel(selectedOrgan)
      .then((model) => {
        if (active) {
          setModelState({ id: selectedOrgan.id, attempt: loadAttempt, model })
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setModelState({
            id: selectedOrgan.id,
            attempt: loadAttempt,
            error: error instanceof Error ? error.message : String(error),
          })
        }
      })
    return () => {
      active = false
    }
  }, [loadAttempt, selectedOrgan])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey) {
        const target = event.target as HTMLElement | null
        if (
          target?.tagName !== "INPUT" &&
          target?.tagName !== "TEXTAREA" &&
          !target?.isContentEditable
        ) {
          event.preventDefault()
          searchRef.current?.focus()
        }
      }
      if (event.key === "Escape" && search) {
        setSearch("")
        searchRef.current?.blur()
      }
      if (event.key === "Escape" && focusMode) setFocusMode(false)
      if (event.key === "Escape" && quizActive) setQuizActive(false)
      if (
        event.key.toLowerCase() === "f" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        const target = event.target as HTMLElement | null
        if (
          target?.tagName !== "INPUT" &&
          target?.tagName !== "TEXTAREA" &&
          !target?.isContentEditable
        ) {
          event.preventDefault()
          setFocusMode((active) => !active)
        }
      }
      if (event.key === "Escape") setOpenSettings(null)
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [focusMode, quizActive, search])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !settingsRef.current?.contains(event.target)
      ) {
        setOpenSettings(null)
      }
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      const requested = new URLSearchParams(window.location.search).get("organ")
      const organ = requested
        ? anatomyCatalog.find(({ id }) => id === requested)
        : initialOrgan.current
      if (organ) {
        setSelectedOrgan(organ)
        setSelectedStructureId(null)
        setRecentOrganIds((current) => [
          organ.id,
          ...current.filter((id) => id !== organ.id),
        ].slice(0, 6))
      }
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  const filteredOrgans = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(locale)
    return anatomyCatalog.filter((entry) => {
      const matchesSearch =
        !query ||
        entry.name[locale].toLocaleLowerCase(locale).includes(query) ||
        entry.name.en.toLocaleLowerCase("en").includes(query) ||
        entry.description[locale].toLocaleLowerCase(locale).includes(query) ||
        entry.id.includes(query)
      const matchesCategory =
        activeCategory === "all" || entry.category === activeCategory
      const matchesFavorites =
        catalogFilter !== "favorites" || favorites.has(entry.id)
      const matchesRecent =
        catalogFilter !== "recent" || recentOrganIds.includes(entry.id)
      return matchesSearch && matchesCategory && matchesFavorites && matchesRecent
    })
  }, [activeCategory, catalogFilter, favorites, locale, recentOrganIds, search])

  const currentModelState =
    modelState?.id === selectedOrgan.id && modelState.attempt === loadAttempt
      ? modelState
      : null
  const organModel = currentModelState?.model ?? null
  const copy = useMemo(
    () => organViewerCopy(locale, organModel?.views),
    [locale, organModel?.views],
  )
  const modelError = currentModelState?.error ?? null
  const structure = organModel?.structures.find(
    ({ id }) => id === selectedStructureId,
  )
  const localizedStructureName = structure
    ? localizedStructureDisplayName(
        structure,
        selectedOrgan.id,
        organModel?.structures.findIndex(({ id }) => id === structure.id) ?? 0,
        locale,
        t,
        formatNumber,
      )
    : null
  const localizedStructureGroupLabel = structure?.group
    ? localizedStructureGroup(structure.group, selectedOrgan.id, locale, t)
    : null
  const structureDescriptionKey =
    selectedOrgan.id === "heart" && structure
      ? heartDescriptionLabels[structure.id]
      : undefined
  const categories = [...new Set(anatomyCatalog.map(({ category }) => category))]
  const favoriteCount = favorites.size
  const filteredStructures = useMemo(() => {
    const query = structureSearch.trim().toLocaleLowerCase(locale)
    return (organModel?.structures ?? []).filter((item) => {
      if (!query) return true
      const itemIndex = organModel?.structures.findIndex(({ id }) => id === item.id) ?? 0
      const localizedName = localizedStructureDisplayName(
        item,
        selectedOrgan.id,
        itemIndex,
        locale,
        t,
        formatNumber,
      )
      return [localizedName, item.label, item.group]
        .some((value) => value.toLocaleLowerCase(locale).includes(query))
    })
  }, [formatNumber, locale, organModel, selectedOrgan.id, structureSearch, t])
  const quizQuestion = quizQuestionId
    ? anatomyCatalog.find(({ id }) => id === quizQuestionId) ?? null
    : null

  const selectOrgan = (entry: AnatomyEntry) => {
    const url = new URL(window.location.href)
    if (url.searchParams.get("organ") !== entry.id) {
      url.searchParams.set("organ", entry.id)
      window.history.pushState({ organ: entry.id }, "", url)
    }
    setSelectedOrgan(entry)
    setSelectedStructureId(null)
    setStructureSearch("")
    setRecentOrganIds((current) => [
      entry.id,
      ...current.filter((id) => id !== entry.id),
    ].slice(0, 6))
  }

  const selectRandomOrgan = () => {
    const choices = anatomyCatalog.filter(({ id }) => id !== selectedOrgan.id)
    const choice = choices[Math.floor(Math.random() * choices.length)]
    if (!choice) throw new Error("The OrganUI anatomy catalog has no alternate model.")
    selectOrgan(choice)
  }

  const prepareQuizQuestion = () => {
    const question = anatomyCatalog[Math.floor(Math.random() * anatomyCatalog.length)]
    if (!question) throw new Error("The OrganUI anatomy catalog is empty.")
    const distractors = shuffle(
      anatomyCatalog.filter(({ id }) => id !== question.id),
    ).slice(0, 3)
    setQuizQuestionId(question.id)
    setQuizChoiceIds(shuffle([question, ...distractors]).map(({ id }) => id))
    setQuizAnswerId(null)
  }

  const startQuiz = () => {
    setQuizScore(0)
    prepareQuizQuestion()
    setQuizActive(true)
  }

  const submitQuizAnswer = (id: AnatomyEntry["id"]) => {
    if (quizAnswerId || !quizQuestion) return
    setQuizAnswerId(id)
    if (id === quizQuestion.id) {
      const nextScore = quizScore + 1
      setQuizScore(nextScore)
      setQuizBestScore((bestScore) => Math.max(bestScore, nextScore))
    }
  }

  const copyOrganLink = async () => {
    const url = new URL(window.location.href)
    if (!["http:", "https:"].includes(url.protocol)) {
      setShareStatus("shareFailed")
      return
    }
    url.searchParams.set("organ", selectedOrgan.id)
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url.toString())
      } else {
        const input = document.createElement("textarea")
        input.value = url.toString()
        input.setAttribute("readonly", "")
        input.style.position = "fixed"
        input.style.opacity = "0"
        document.body.appendChild(input)
        input.select()
        const copied = document.execCommand("copy")
        input.remove()
        if (!copied) throw new Error("Clipboard copy is unavailable")
      }
      setShareStatus("shareCopied")
    } catch {
      setShareStatus("shareFailed")
    }
  }

  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      try {
        window.localStorage.setItem(favoriteStorageKey, JSON.stringify([...next]))
      } catch {
        // Favorites remain available for the current session.
      }
      return next
    })
  }

  return (
    <div className={`app-shell${focusMode ? " is-focus-mode" : ""}`} dir={direction}>
      {quizActive && quizQuestion && (
        <div
          className="quiz-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQuizActive(false)
          }}
        >
          <section className="quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
            <header className="quiz-modal-header">
              <span className="quiz-modal-icon"><Sparkles size={20} /></span>
              <div>
                <span className="quiz-eyebrow">{t("quizMode")}</span>
                <h2 id="quiz-title">{t("quizQuestion")}</h2>
              </div>
              <button
                className="quiz-close"
                type="button"
                aria-label={t("quizClose")}
                onClick={() => setQuizActive(false)}
              >
                <X size={18} />
              </button>
            </header>
            <div className="quiz-scores">
              <div><span>{t("quizScore")}</span><strong>{formatNumber(quizScore)}</strong></div>
              <div><span>{t("quizBest")}</span><strong>{formatNumber(quizBestScore)}</strong></div>
            </div>
            <p className="quiz-description" dir="auto">{quizQuestion.description[locale]}</p>
            <div className="quiz-options" role="group" aria-label={t("quizQuestion")}>
              {quizChoiceIds.map((id) => {
                const choice = anatomyCatalog.find((entry) => entry.id === id)
                if (!choice) return null
                const isCorrect = id === quizQuestion.id
                const isSelected = id === quizAnswerId
                const stateClass = quizAnswerId
                  ? isCorrect
                    ? " is-correct"
                    : isSelected
                      ? " is-wrong"
                      : ""
                  : ""
                return (
                  <button
                    className={`quiz-option${stateClass}`}
                    type="button"
                    key={id}
                    disabled={quizAnswerId !== null}
                    onClick={() => submitQuizAnswer(id)}
                  >
                    <span>{choice.name[locale]}</span>
                    {quizAnswerId && isCorrect && <Check size={17} aria-hidden="true" />}
                    {quizAnswerId && isSelected && !isCorrect && <X size={17} aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
            {quizAnswerId && (
              <div className={`quiz-feedback${quizAnswerId === quizQuestion.id ? " is-correct" : " is-wrong"}`} role="status" aria-live="polite">
                <strong>
                  {quizAnswerId === quizQuestion.id
                    ? t("quizCorrect")
                    : `${t("quizIncorrect")} ${quizQuestion.name[locale]}`}
                </strong>
                <button className="quiz-next" type="button" onClick={prepareQuizQuestion}>
                  {t("quizNext")} <ArrowUpLeft size={15} aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        </div>
      )}
      {onboardingStep && (
        <div className="onboarding-backdrop" role="presentation">
          <section className="onboarding-card" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
            <div className="onboarding-brand">
              <img src="/organui-icon.svg" alt="" aria-hidden="true" />
              <span>OrganUI</span>
            </div>
            {onboardingStep === "language" ? (
              <>
                <div className="onboarding-eyebrow">{t("onboardingEyebrow")}</div>
                <h2 id="onboarding-title">{t("onboardingLanguageTitle")}</h2>
                <p>{t("onboardingLanguageBody")}</p>
                <div className="onboarding-languages" role="listbox" aria-label={t("languageLabel")}>
                  {localeOptions.map(({ value, label }) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected={locale === value}
                      className={locale === value ? "is-selected" : ""}
                      key={value}
                      onClick={() => setLocale(value)}
                    >
                      <span>{value.toUpperCase()}</span>
                      <strong lang={value === "zh" ? "zh-CN" : value} dir="auto">{label}</strong>
                      {locale === value && <Check size={18} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                <button className="onboarding-primary" type="button" onClick={() => setOnboardingStep("terms")}>
                  {t("onboardingContinue")}
                  <ArrowUpLeft size={16} aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <div className="onboarding-eyebrow">{t("educational")}</div>
                <h2 id="onboarding-title">{t("onboardingTermsTitle")}</h2>
                <div className="onboarding-terms">
                  <ShieldCheck size={22} aria-hidden="true" />
                  <p>{t("onboardingTermsBody")}</p>
                </div>
                <p className="onboarding-consent-copy">{t("onboardingTermsCopy")}</p>
                <button
                  className="onboarding-primary"
                  type="button"
                  onClick={() => {
                    try {
                      window.localStorage.setItem(consentStorageKey, "true")
                    } catch {
                      // Consent can still apply for the current session.
                    }
                    setOnboardingStep(null)
                  }}
                >
                  {t("onboardingAccept")}
                  <Check size={16} aria-hidden="true" />
                </button>
              </>
            )}
          </section>
        </div>
      )}
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label={t("brandLabel")}>
          <span className="brand-mark">
            <img src="/organui-icon.svg" alt="" aria-hidden="true" />
          </span>
          <span className="brand-copy">
            <strong>OrganUI</strong>
            <small>{t("design")}</small>
          </span>
        </a>

        <div className="sidebar-label">{t("workspaceLabel")}</div>
        <a
          className={`sidebar-link section-nav-link${activeSection === "anatomy" ? " is-active" : ""}`}
          href="#anatomy"
          aria-current={activeSection === "anatomy" ? "page" : undefined}
          onClick={() => setActiveSection("anatomy")}
        >
          <Activity size={18} />
          <span>{t("anatomy")}</span>
          {activeSection === "anatomy" && <span className="live-dot" aria-label={t("activeStatus")} />}
        </a>
        <a
          className={`sidebar-link section-nav-link${activeSection === "charts" ? " is-active" : ""}`}
          href="#clinical-charts"
          aria-current={activeSection === "charts" ? "page" : undefined}
          onClick={() => setActiveSection("charts")}
        >
          <HeartPulse size={18} />
          <span>{t("clinicalCharts")}</span>
          {activeSection === "charts" && <span className="live-dot" aria-label={t("activeStatus")} />}
        </a>
        <a className="sidebar-link" href="https://organui.com/docs/components/organs" target="_blank" rel="noreferrer">
          <HeartPulse size={18} />
          <span>{t("organsLink")}</span>
          <ArrowUpLeft className="external-icon" size={14} />
        </a>

        <div className="sidebar-divider" />
        <div className="sidebar-label">{t("resources")}</div>
        <a className="sidebar-link" href="https://organui.com/docs" target="_blank" rel="noreferrer">
          <BookOpen size={18} />
          <span>{t("docs")}</span>
          <ArrowUpLeft className="external-icon" size={14} />
        </a>

        <div className="sidebar-note">
          <span className="note-icon"><Sparkles size={16} /></span>
          <strong>{t("componentsTitle")}</strong>
          <p>{t("componentsBody")}</p>
          <a href="https://organui.com" target="_blank" rel="noreferrer">
            {t("visitOrganUI")} <ArrowUpLeft size={14} />
          </a>
        </div>

        <div className="sidebar-bottom">
          <span className="status-indicator" />
          <span>{t("noPatientData")}</span>
        </div>
      </aside>

      <main className="main-area" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>{t("workspace")}</span>
            <span className="crumb-separator">/</span>
            <strong>{activeSection === "charts" ? t("clinicalCharts") : t("anatomy")}</strong>
          </div>
          <div className="topbar-actions">
            {activeSection === "anatomy" && <label className="search-box">
              <Search size={16} />
              <input
                ref={searchRef}
                aria-label={t("searchPlaceholder")}
                placeholder={t("searchPlaceholder")}
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
              />
              <kbd>/</kbd>
            </label>}
            <div className="toolbar-settings" ref={settingsRef}>
              <div className="toolbar-popover-anchor">
                <button
                  className={`toolbar-setting-button${openSettings === "language" ? " is-open" : ""}`}
                  type="button"
                  aria-label={t("languageLabel")}
                  aria-haspopup="dialog"
                  aria-expanded={openSettings === "language"}
                  aria-controls="language-picker"
                  onClick={() => setOpenSettings((open) => open === "language" ? null : "language")}
                >
                  <Languages size={15} aria-hidden="true" />
                  <span>{t("languageLabel")}</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
                {openSettings === "language" && (
                  <div className="settings-popover language-popover" id="language-picker" role="dialog" aria-label={t("languageLabel")}>
                    <div className="settings-popover-heading">
                      <strong>{t("languageLabel")}</strong>
                      <span>{t("languagePickerDescription")}</span>
                    </div>
                    <div className="language-options" role="listbox" aria-label={t("languageLabel")}>
                      {localeOptions.map(({ value, label }) => (
                        <button
                          className={`language-option${locale === value ? " is-selected" : ""}`}
                          type="button"
                          role="option"
                          aria-selected={locale === value}
                          key={value}
                          onClick={() => {
                            setLocale(value)
                            setOpenSettings(null)
                          }}
                        >
                          <span className={`language-code language-code-${value}`}>{value.toUpperCase()}</span>
                          <strong lang={value === "zh" ? "zh-CN" : value} dir="auto">{label}</strong>
                          {locale === value && <Check size={16} aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="toolbar-popover-anchor">
                <button
                  className={`toolbar-setting-button${openSettings === "theme" ? " is-open" : ""}`}
                  type="button"
                  aria-label={t("themeLabel")}
                  aria-haspopup="dialog"
                  aria-expanded={openSettings === "theme"}
                  aria-controls="theme-picker"
                  onClick={() => setOpenSettings((open) => open === "theme" ? null : "theme")}
                >
                  <Palette size={15} aria-hidden="true" />
                  <span>{t(`theme_${theme}` as MessageKey)}</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
                {openSettings === "theme" && (
                  <div className="settings-popover theme-popover" id="theme-picker" role="dialog" aria-label={t("themeLabel")}>
                    <div className="settings-popover-heading">
                      <strong>{t("themeLabel")}</strong>
                      <span>{t("themePickerDescription")}</span>
                    </div>
                    <div className="theme-options" role="listbox" aria-label={t("themeLabel")}>
                      {themes.map((value) => (
                        <button
                          className={`theme-option${theme === value ? " is-selected" : ""}`}
                          type="button"
                          role="option"
                          aria-selected={theme === value}
                          key={value}
                          onClick={() => {
                            setTheme(value)
                            setOpenSettings(null)
                          }}
                        >
                          <span className="theme-swatch" style={{ backgroundColor: themeSwatches[value] }} />
                          <span className="theme-option-name">{t(`theme_${value}` as MessageKey)}</span>
                          {theme === value && <Check size={15} aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <a className="docs-button" href="https://organui.com/docs" target="_blank" rel="noreferrer">
              <BookOpen size={15} /> {t("docs")}
            </a>
          </div>
        </header>

        <div className="page-content">
        {activeSection === "charts" ? (
          <Suspense fallback={<div className="organ-loading" role="status"><LoaderCircle size={23} className="loading-spinner" /><span>{t("loading")}</span></div>}>
            <ClinicalCharts locale={locale} />
          </Suspense>
        ) : <>
          <section className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> {t("catalog")}</div>
              <h1>{t("heading")}</h1>
              <p>{t("subheading")}</p>
            </div>
            <div className="page-heading-actions">
              <button className="quiz-launch-button" type="button" onClick={startQuiz}>
                <Sparkles size={16} aria-hidden="true" />
                {t("startQuiz")}
              </button>
              <div className="educational-tag"><ShieldCheck size={16} /> {t("educational")}</div>
            </div>
          </section>

          <section className="metric-grid" aria-label={t("categories")}>
            <article className="metric-card">
              <span className="metric-icon rose"><Layers3 size={18} /></span>
              <div>
                <span className="metric-label">{t("organs")}</span>
                <strong>{formatNumber(44)} <small>{t("models")}</small></strong>
              </div>
            </article>
            <article className="metric-card">
              <span className="metric-icon teal"><Filter size={18} /></span>
              <div>
                <span className="metric-label">{t("categories")}</span>
                <strong>{formatNumber(categories.length)} <small>{t("categories")}</small></strong>
              </div>
            </article>
            <article className="metric-card">
              <span className="metric-icon violet"><Bookmark size={18} /></span>
              <div>
                <span className="metric-label">{t("selectedOrgans")}</span>
                <strong>{formatNumber(favoriteCount)} <small>{t("favorites")}</small></strong>
              </div>
            </article>
          </section>

          <section className="workspace-grid" id="anatomy">
            <aside className="panel catalog-panel">
              <div className="panel-heading">
                <div>
                  <div className="panel-kicker">{t("modelHeading")}</div>
                  <h2>{t("anatomicalPanel")}</h2>
                </div>
                <span className="count-badge">{formatNumber(filteredOrgans.length)}</span>
              </div>
              <div className="catalog-filters">
                <select
                  className="category-select"
                  aria-label={t("categories")}
                  value={activeCategory}
                  onChange={(event) => setActiveCategory(event.currentTarget.value)}
                >
                  <option value="all">{t("allCategories")}</option>
                  {categories.map((category) => (
                    <option value={category} key={category}>
                      {t(`category_${category}` as MessageKey)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="catalog-tabs" role="group" aria-label={t("anatomicalPanel")}>
                {([
                  ["all", "allModels", anatomyCatalog.length],
                  ["favorites", "favorites", favoriteCount],
                  ["recent", "recentModels", recentOrganIds.length],
                ] as const).map(([filter, label, count]) => (
                  <button
                    className={`catalog-tab${catalogFilter === filter ? " is-active" : ""}`}
                    type="button"
                    aria-pressed={catalogFilter === filter}
                    key={filter}
                    onClick={() => setCatalogFilter(filter)}
                  >
                    {filter === "recent" ? <History size={13} /> : filter === "favorites" ? <Bookmark size={13} /> : <Layers3 size={13} />}
                    <span>{t(label)}</span>
                    <small>{formatNumber(count)}</small>
                  </button>
                ))}
              </div>
              {recentOrganIds.length > 0 && catalogFilter !== "recent" && (
                <div className="recent-models">
                  <span className="recent-models-label"><History size={12} /> {t("recentModels")}</span>
                  <div className="recent-models-list">
                    {recentOrganIds.slice(0, 3).map((id) => {
                      const recentOrgan = anatomyCatalog.find((entry) => entry.id === id)
                      if (!recentOrgan) return null
                      return (
                        <button
                          className={`recent-model-chip${selectedOrgan.id === id ? " is-selected" : ""}`}
                          type="button"
                          key={id}
                          onClick={() => selectOrgan(recentOrgan)}
                        >
                          {recentOrgan.name[locale]}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
              <div className="organ-list" role="listbox" aria-label={t("anatomicalPanel")}>
                {filteredOrgans.map((entry) => {
                  const Icon = categoryIcons[entry.category]
                  const selected = entry.id === selectedOrgan.id
                  const favorite = favorites.has(entry.id)
                  return (
                    <div className={`organ-row-wrap${selected ? " is-selected" : ""}`} key={entry.id}>
                      <button
                        className="organ-row"
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => selectOrgan(entry)}
                      >
                        <span className="organ-row-icon"><Icon size={16} aria-hidden="true" /></span>
                        <span className="organ-row-copy">
                          <strong>{entry.name[locale]}</strong>
                          <small>{t(`category_${entry.category}` as MessageKey)}</small>
                        </span>
                      </button>
                      <button
                        className={`organ-favorite${favorite ? " is-favorite" : ""}`}
                        type="button"
                        aria-label={favorite ? t("unfavorite") : t("favorite")}
                        title={favorite ? t("unfavorite") : t("favorite")}
                        aria-pressed={favorite}
                        onClick={() => toggleFavorite(entry.id)}
                      >
                        <Bookmark size={14} fill={favorite ? "currentColor" : "none"} />
                      </button>
                    </div>
                  )
                })}
                {filteredOrgans.length === 0 && (
                  <div className="empty-state">
                    <Search size={18} />
                    <p>{catalogFilter === "favorites" && favorites.size === 0 ? t("noFavorites") : catalogFilter === "recent" && recentOrganIds.length === 0 ? t("recentEmpty") : t("noMatches")}</p>
                  </div>
                )}
              </div>
              <div className="catalog-footer">
                <span><CircleDot size={12} /> {t("resultCount")}</span>
                <strong>{formatNumber(filteredOrgans.length)} / {formatNumber(44)}</strong>
              </div>
            </aside>

            <article className="panel viewer-panel">
              <div className="panel-heading">
                <div>
                  <div className="panel-kicker">{t("modelHeading")}</div>
                  <h2>{selectedOrgan.name[locale]}</h2>
                </div>
                <div className="viewer-actions">
                  <div className="viewer-actions-top">
                    <button
                      className={`focus-mode-button${focusMode ? " is-active" : ""}`}
                      type="button"
                      aria-label={focusMode ? t("exitFocusMode") : t("focusMode")}
                      title={`${focusMode ? t("exitFocusMode") : t("focusMode")} (F)`}
                      aria-pressed={focusMode}
                      onClick={() => setFocusMode((active) => !active)}
                    >
                      {focusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                    </button>
                    <button
                      className="share-organ-button"
                      type="button"
                      aria-label={t("shareOrgan")}
                      title={t("shareOrgan")}
                      onClick={() => void copyOrganLink()}
                    >
                      <Share2 size={14} />
                    </button>
                    <span className="model-chip"><span /> {t("interactive3D")}</span>
                  </div>
                  <span className="share-status" aria-live="polite">
                    {shareStatus ? t(shareStatus) : ""}
                  </span>
                </div>
              </div>
              {modelError ? (
                <div className="model-load-error" role="alert">
                  <Stethoscope size={22} />
                  <strong>{t("modelError")}</strong>
                  <p>{modelError}</p>
                  <button className="retry-button" type="button" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>
                    {t("tryAgain")}
                  </button>
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="organ-loading" role="status">
                      <LoaderCircle size={23} className="loading-spinner" />
                      <span>{t("loading")}</span>
                    </div>
                  }
                >
                  <ActiveOrgan
                    key={selectedOrgan.id}
                    className="organ-stage"
                    selectedId={selectedStructureId}
                    onSelectionChange={setSelectedStructureId}
                    label={`${t("modelHeading")} · ${selectedOrgan.name[locale]}`}
                    translations={copy}
                    controls
                    attribution
                  />
                </Suspense>
              )}
              <div className="viewer-caption">
                <Move3D size={15} />
                <span>{t("controlsHelp")}</span>
              </div>
            </article>

            <aside className="panel details-panel">
              <div className="panel-heading details-heading">
                <div>
                  <div className="panel-kicker">{t("anatomyGuide")}</div>
                  <h2>{selectedOrgan.name[locale]}</h2>
                </div>
                <span className="count-badge">{formatNumber(organModel?.structures.length ?? 0)}</span>
              </div>

              <div className="selected-organ-card">
                <span className="selected-icon"><HeartPulse size={18} /></span>
                <div>
                  <span className="selected-label">{t("selection")}</span>
                  <strong>{selectedOrgan.name[locale]}</strong>
                  <p>{selectedOrgan.description[locale]}</p>
                  <div className="selected-organ-actions">
                    <button className="random-organ-button" type="button" onClick={selectRandomOrgan}>
                      <Shuffle size={13} /> {t("randomOrgan")}
                    </button>
                  </div>
                </div>
              </div>

              <div className="structure-section">
                <div className="structure-section-heading">
                  <span>{t("structures")}</span>
                  <span>{formatNumber(organModel?.structures.length ?? 0)}</span>
                </div>
                {structure && localizedStructureName ? (
                  <div className="selected-structure-card" aria-live="polite">
                    <span className="structure-color" style={{ backgroundColor: structure.color }} />
                    <div>
                      <span className="selected-label">{t("selectedStructure")}</span>
                      <strong dir="auto">{localizedStructureName}</strong>
                      {localizedStructureGroupLabel && (
                        <span className="structure-group">
                          {localizedStructureGroupLabel}
                        </span>
                      )}
                      <p dir="auto">{localizedStructureDescription(
                        structure,
                        selectedOrgan.name[locale],
                        localizedStructureName,
                        locale,
                        structureDescriptionKey,
                        t,
                      )}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="structure-empty">
                    <Microscope size={18} />
                    <p>{organModel && organModel.structures.length > 0
                      ? t("chooseStructure")
                      : organModel
                        ? t("noStructure")
                        : t("loading")}
                    </p>
                  </div>
                )}
                {organModel && organModel.structures.length > 0 && (
                  <>
                    <label className="structure-search">
                      <Search size={14} aria-hidden="true" />
                      <input
                        aria-label={t("searchStructures")}
                        placeholder={t("searchStructures")}
                        value={structureSearch}
                        onChange={(event) => setStructureSearch(event.currentTarget.value)}
                      />
                      {structureSearch && (
                        <button
                          type="button"
                          aria-label={t("clearSearch")}
                          onClick={() => setStructureSearch("")}
                        >
                          <X size={14} />
                        </button>
                      )}
                    </label>
                    <div className="structure-list" role="list" aria-label={t("structures")}>
                    {filteredStructures.map((item) => {
                      const index = organModel.structures.findIndex(({ id }) => id === item.id)
                      const itemDescriptionKey = selectedOrgan.id === "heart"
                        ? heartDescriptionLabels[item.id]
                        : undefined
                      const itemName = localizedStructureDisplayName(
                        item,
                        selectedOrgan.id,
                        index,
                        locale,
                        t,
                        formatNumber,
                      )
                      const itemGroup = localizedStructureGroup(
                        item.group,
                        selectedOrgan.id,
                        locale,
                        t,
                      )
                      return (
                        <button
                          className={`structure-list-item${item.id === selectedStructureId ? " is-selected" : ""}`}
                          type="button"
                          aria-pressed={item.id === selectedStructureId}
                          key={item.id}
                          onClick={() => setSelectedStructureId(item.id)}
                        >
                          <span className="structure-list-topline">
                            <span className="structure-list-color" style={{ backgroundColor: item.color }} />
                            <strong dir="auto">{itemName}</strong>
                            <span className="structure-list-index">{formatNumber(index + 1)}</span>
                          </span>
                          {itemGroup && (
                            <span className="structure-list-group" dir="auto">
                              {itemGroup}
                            </span>
                          )}
                          <span className="structure-list-description" dir="auto">
                            {localizedStructureDescription(
                              item,
                              selectedOrgan.name[locale],
                              itemName,
                              locale,
                              itemDescriptionKey,
                              t,
                            )}
                          </span>
                        </button>
                      )
                    })}
                    {filteredStructures.length === 0 && (
                      <div className="structure-no-results">
                        <Search size={16} />
                        <span>{t("noStructureMatches")}</span>
                      </div>
                    )}
                  </div>
                  </>
                )}
              </div>

              <div className="study-tip">
                <span><AudioLines size={15} /></span>
                <div>
                  <strong>{t("studyTip")}</strong>
                  <p>{t("studyTipBody")}</p>
                </div>
              </div>
              <a className="source-link" href="https://organui.com/docs/licences" target="_blank" rel="noreferrer">
                {t("license")} <ArrowUpLeft size={14} />
              </a>
            </aside>
          </section>

          <footer className="disclaimer">
            <ShieldCheck size={17} />
            <p>{t("disclaimer")}</p>
            <a href="https://organui.com/docs/licences" target="_blank" rel="noreferrer">
              {t("license")} <ArrowUpLeft size={14} />
            </a>
          </footer>
        </>}
        </div>
      </main>
      {updateUrl && !updateDismissed && (
        <div className="update-overlay" role="presentation">
          <section className="update-banner" role="dialog" aria-modal="true" aria-live="polite" dir={direction}>
            <button className="update-close" type="button" aria-label={t("updateLater")} onClick={() => setUpdateDismissed(true)}>
              <X size={16} />
            </button>
            <div className="update-icon" aria-hidden="true"><Download size={25} /></div>
            <div className="update-copy">
              <span className="update-kicker">{t("updateAvailable")}</span>
              <strong>{t("updateTitle").replace("{version}", latestVersion ?? "")}</strong>
              <p>{updatePermissionRequired ? t("updatePermission") : updateFailed ? t("updateFailed") : t("updateDescription")}</p>
            </div>
            <div className="update-version-row">
              <div><span>{t("currentVersion")}</span><strong>{currentVersion ?? "—"}</strong></div>
              <span className="update-version-arrow" aria-hidden="true">→</span>
              <div><span>{t("newVersion")}</span><strong>{latestVersion ?? "—"}</strong></div>
            </div>
            <button
              className="update-action"
              type="button"
              disabled={updateDownloading}
              onClick={async () => {
                if (!updateUrl || !latestVersion) return
                setUpdateDownloading(true)
                try {
                  window.localStorage.setItem("organui.pending-update", JSON.stringify({
                    from: currentVersion ?? "",
                    to: latestVersion,
                  }))
                  const result = await AppUpdater.downloadAndInstall({ url: updateUrl })
                  setUpdatePermissionRequired(result.status === "permission-required")
                  setUpdateFailed(result.status === "failed")
                  if (result.status === "install-opened") setUpdateDismissed(true)
                } finally {
                  setUpdateDownloading(false)
                }
              }}
            >
              {updateDownloading ? t("updateDownloading") : updatePermissionRequired ? t("updatePermissionRetry") : t("updateInstall")}
            </button>
          </section>
        </div>
      )}
      {updateSuccess && (
        <div className="update-overlay" role="presentation">
          <section className="update-success" role="dialog" aria-modal="true" aria-live="polite" dir={direction}>
            <button className="update-close" type="button" aria-label={t("close")} onClick={() => setUpdateSuccess(null)}>
              <X size={16} />
            </button>
            <div className="update-success-icon" aria-hidden="true"><Check size={28} /></div>
            <span className="update-kicker">{t("updateSuccessTitle")}</span>
            <strong>{t("updateSuccessMessage")
              .replace("{from}", updateSuccess.from)
              .replace("{to}", updateSuccess.to)}</strong>
            <button className="update-action" type="button" onClick={() => setUpdateSuccess(null)}>
              {t("updateSuccessClose")}
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
