import { lazy, type ComponentType, type LazyExoticComponent } from "react"
import type { OrganModel, OrganViewerProps } from "@/components/organ-viewer"

export type AnatomyId =
  | "adrenals" | "appendix" | "bladder" | "brain" | "breast" | "cell"
  | "diaphragm" | "ear" | "esophagus" | "eye" | "gallbladder" | "hair"
  | "heart" | "intestines" | "joints" | "kidneys" | "larynx" | "liver"
  | "liver-lobule" | "lungs" | "lymph" | "muscles" | "nails" | "nerves"
  | "nose" | "pancreas" | "parathyroid" | "pharynx" | "pineal" | "pituitary"
  | "prostate" | "salivary-glands" | "skeleton" | "skin" | "spinal-cord"
  | "spleen" | "stomach" | "teeth" | "thymus" | "thyroid" | "tongue"
  | "uterus" | "vessels" | "vestibular"

export type AnatomyCategory =
  | "endocrine" | "digestive" | "urinary" | "nervous" | "circulatory"
  | "respiratory" | "sensory" | "musculoskeletal" | "reproductive"
  | "integumentary" | "cellular" | "immune"

export type LocalizedText = Record<"fa" | "en" | "zh" | "ar", string>
type ComponentModule = Record<string, unknown>
type AnatomyComponentProps = Omit<OrganViewerProps, "model">
type ComponentImporter = () => Promise<ComponentModule>

const componentModules = import.meta.glob<ComponentModule>("/src/components/*.tsx")

export type AnatomyEntry = {
  id: AnatomyId
  category: AnatomyCategory
  name: LocalizedText
  description: LocalizedText
  module: ComponentImporter
  exportName: string
  modelName: string
}

type Copy = [name: string, description: string]
type OrganSeed = [id: AnatomyId, category: AnatomyCategory, fa: Copy, en: Copy, zh: Copy, ar: Copy, exportName: string]

const organSeeds: OrganSeed[] = [
  ["adrenals", "endocrine", ["غدد فوق‌کلیوی", "غدد کوچکی که روی کلیه‌ها قرار دارند."], ["Adrenal glands", "Small endocrine glands located above the kidneys."], ["肾上腺", "位于肾脏上方的内分泌腺体。"], ["الغدتان الكظريتان", "غدتان صمّاوان صغيرتان تقعان فوق الكليتين."], "Adrenals"],
  ["appendix", "digestive", ["آپاندیس", "بخش باریک لوله‌مانند و کور انتها که به ابتدای رودهٔ بزرگ متصل است."], ["Appendix", "A narrow pouch connected to the beginning of the large intestine."], ["阑尾", "连接于大肠起始部的一段细小管状结构。"], ["الزائدة الدودية", "جيب ضيق متصل ببداية الأمعاء الغليظة."], "Appendix"],
  ["bladder", "urinary", ["مثانه", "اندامی عضلانی برای ذخیرهٔ موقت ادرار."], ["Urinary bladder", "A muscular organ that stores urine before urination."], ["膀胱", "在排尿前暂时储存尿液的肌性器官。"], ["المثانة البولية", "عضو عضلي يخزن البول مؤقتًا قبل التبوّل."], "Bladder"],
  ["brain", "nervous", ["مغز", "مرکز اصلی پردازش اطلاعات و هماهنگی دستگاه عصبی."], ["Brain", "The central organ for processing information and coordinating the nervous system."], ["脑", "负责处理信息并协调神经系统活动的中枢器官。"], ["الدماغ", "العضو المركزي لمعالجة المعلومات وتنسيق الجهاز العصبي."], "Brain"],
  ["breast", "reproductive", ["پستان", "بافت غده‌ای قفسهٔ سینه؛ ساختار با تفاوت طبیعی میان افراد."], ["Breast", "Glandular chest tissue with natural anatomical variation."], ["乳房", "胸部的腺体组织，解剖形态因人而异。"], ["الثدي", "نسيج غدي في الصدر، ويختلف تشريحيًا من شخص لآخر."], "Breast"],
  ["cell", "cellular", ["سلول", "واحد پایهٔ ساختار و عملکرد موجود زنده."], ["Cell", "The basic structural and functional unit of a living organism."], ["细胞", "构成生物体并承担功能的基本单位。"], ["الخلية", "الوحدة الأساسية لبنية الكائن الحي ووظيفته."], "Cell"],
  ["diaphragm", "respiratory", ["دیافراگم", "عضلهٔ اصلی تنفس که قفسهٔ سینه را از شکم جدا می‌کند."], ["Diaphragm", "The main muscle of breathing, separating the chest from the abdomen."], ["膈肌", "分隔胸腔与腹腔并参与呼吸的主要肌肉。"], ["الحجاب الحاجز", "العضلة الرئيسية للتنفس، وتفصل الصدر عن البطن."], "Diaphragm"],
  ["ear", "sensory", ["گوش", "اندام حسی مسئول شنیدن و حفظ تعادل."], ["Ear", "The sensory organ for hearing and balance."], ["耳", "负责听觉并参与维持平衡的感觉器官。"], ["الأذن", "عضو حسي للسمع والمساهمة في التوازن."], "Ear"],
  ["esophagus", "digestive", ["مری", "لوله‌ای عضلانی که غذا را به معده می‌رساند."], ["Esophagus", "A muscular tube that carries food from the throat to the stomach."], ["食管", "将食物从咽部输送至胃的肌性管道。"], ["المريء", "أنبوب عضلي ينقل الطعام من البلعوم إلى المعدة."], "Esophagus"],
  ["eye", "sensory", ["چشم", "اندام بینایی برای دریافت اطلاعات نوری."], ["Eye", "The sensory organ that detects light for vision."], ["眼", "接收光线并形成视觉的感觉器官。"], ["العين", "عضو حسي يستقبل الضوء لتمكين الإبصار."], "Eye"],
  ["gallbladder", "digestive", ["کیسهٔ صفرا", "اندامی که صفرا را ذخیره و تغلیظ می‌کند."], ["Gallbladder", "An organ that stores and concentrates bile."], ["胆囊", "储存并浓缩胆汁的器官。"], ["المرارة", "عضو يخزن العصارة الصفراوية ويركّزها."], "Gallbladder"],
  ["hair", "integumentary", ["مو", "رشته‌های کراتینی که از پوست بیرون می‌آیند."], ["Hair", "Keratin fibres that grow from the skin."], ["毛发", "从皮肤生长出的角蛋白纤维。"], ["الشعر", "ألياف من الكيراتين تنمو من الجلد."], "Hair"],
  ["heart", "circulatory", ["قلب", "اندام عضلانی که خون را در دستگاه گردش خون به جریان می‌اندازد."], ["Heart", "A muscular organ that pumps blood through the circulatory system."], ["心脏", "推动血液在循环系统中流动的肌性器官。"], ["القلب", "عضو عضلي يضخ الدم عبر الجهاز الدوري."], "Heart"],
  ["intestines", "digestive", ["روده‌ها", "لولهٔ گوارشی که بیشتر هضم و جذب مواد غذایی در آن انجام می‌شود."], ["Intestines", "The digestive tract where most nutrient digestion and absorption take place."], ["肠", "进行大部分食物消化和营养吸收的消化道。"], ["الأمعاء", "القناة الهضمية التي يحدث فيها معظم الهضم وامتصاص المغذيات."], "Intestines"],
  ["joints", "musculoskeletal", ["مفاصل", "محل اتصال استخوان‌ها که حرکت یا پایداری را ممکن می‌کند."], ["Joints", "Connections between bones that enable movement or stability."], ["关节", "连接骨骼并支持活动或稳定的结构。"], ["المفاصل", "مواضع اتصال العظام التي تتيح الحركة أو الثبات."], "Joints"],
  ["kidneys", "urinary", ["کلیه‌ها", "اندام‌هایی که خون را تصفیه و در تشکیل ادرار نقش دارند."], ["Kidneys", "Organs that filter blood and help produce urine."], ["肾脏", "过滤血液并参与尿液形成的器官。"], ["الكليتان", "عضوان يرشحان الدم ويسهمان في تكوين البول."], "Kidneys"],
  ["larynx", "respiratory", ["حنجره", "بخشی از راه هوایی فوقانی که در تولید صدا نیز نقش دارد."], ["Larynx", "Part of the upper airway that also contributes to voice production."], ["喉", "上呼吸道的一部分，也参与发声。"], ["الحنجرة", "جزء من مجرى الهواء العلوي ويسهم في إصدار الصوت."], "Larynx"],
  ["liver", "digestive", ["کبد", "اندامی که در سوخت‌وساز، پردازش مواد و تولید صفرا نقش دارد."], ["Liver", "An organ involved in metabolism, processing substances, and bile production."], ["肝脏", "参与物质代谢、加工及胆汁生成的器官。"], ["الكبد", "عضو يشارك في الاستقلاب ومعالجة المواد وإنتاج العصارة الصفراوية."], "Liver"],
  ["liver-lobule", "digestive", ["لوبول کبدی", "واحد بافت‌شناختی سازندهٔ بخش عمدهٔ بافت کبد."], ["Liver lobule", "A microscopic structural unit that makes up much of the liver."], ["肝小叶", "构成肝脏大部分组织的显微结构单位。"], ["الفصيص الكبدي", "وحدة مجهرية بنيوية تكوّن جزءًا كبيرًا من نسيج الكبد."], "LiverLobule"],
  ["lungs", "respiratory", ["ریه‌ها", "اندام‌های تنفسی که تبادل اکسیژن و دی‌اکسیدکربن در آن‌ها انجام می‌شود."], ["Lungs", "The respiratory organs where oxygen and carbon dioxide are exchanged."], ["肺", "进行氧气与二氧化碳交换的呼吸器官。"], ["الرئتان", "عضوا التنفس اللذان يحدث فيهما تبادل الأكسجين وثاني أكسيد الكربون."], "Lungs"],
  ["lymph", "immune", ["گره لنفاوی", "ساختاری کوچک که در مسیر عروق لنفاوی به پالایش لنف کمک می‌کند."], ["Lymph node", "A small structure along lymphatic vessels that helps filter lymph."], ["淋巴结", "位于淋巴管通路、参与过滤淋巴液的小型结构。"], ["العقدة اللمفاوية", "بنية صغيرة على مسار الأوعية اللمفاوية تسهم في ترشيح اللمف."], "Lymph"],
  ["muscles", "musculoskeletal", ["ماهیچه‌ها", "بافت‌هایی که با انقباض در حرکت و حفظ وضعیت بدن نقش دارند."], ["Muscles", "Tissues that contract to support movement and posture."], ["肌肉", "通过收缩参与运动并维持姿势的组织。"], ["العضلات", "أنسجة تنقبض للمساعدة في الحركة والمحافظة على وضعية الجسم."], "Muscles"],
  ["nails", "integumentary", ["ناخن‌ها", "صفحات کراتینی محافظ در انتهای انگشتان."], ["Nails", "Protective keratin plates at the ends of the fingers and toes."], ["指甲", "位于手指和脚趾末端的角蛋白保护板。"], ["الأظافر", "صفائح واقية من الكيراتين عند أطراف أصابع اليدين والقدمين."], "Nails"],
  ["nerves", "nervous", ["اعصاب", "دسته‌های رشته‌ای که پیام‌ها را در دستگاه عصبی منتقل می‌کنند."], ["Nerves", "Bundles of fibres that carry signals through the nervous system."], ["神经", "在神经系统中传导信号的纤维束。"], ["الأعصاب", "حزم من الألياف تنقل الإشارات عبر الجهاز العصبي."], "Nerves"],
  ["nose", "sensory", ["بینی", "بخش ابتدایی راه هوایی و اندام حس بویایی."], ["Nose", "The entrance to the airway and the organ of smell."], ["鼻", "呼吸道入口，也是嗅觉器官。"], ["الأنف", "مدخل مجرى الهواء وعضو حاسة الشم."], "Nose"],
  ["pancreas", "digestive", ["پانکراس", "غده‌ای که آنزیم‌های گوارشی و هورمون‌هایی مانند انسولین ترشح می‌کند."], ["Pancreas", "A gland that releases digestive enzymes and hormones, including insulin."], ["胰腺", "分泌消化酶及包括胰岛素在内的激素的腺体。"], ["البنكرياس", "غدة تفرز إنزيمات هضمية وهرمونات منها الإنسولين."], "Pancreas"],
  ["parathyroid", "endocrine", ["غدد پاراتیروئید", "غدد کوچکی که در تنظیم کلسیم خون نقش دارند."], ["Parathyroid glands", "Small glands that help regulate calcium levels in the blood."], ["甲状旁腺", "帮助调节血钙水平的小型腺体。"], ["الغدد جارات الدرقية", "غدد صغيرة تسهم في تنظيم مستوى الكالسيوم في الدم."], "Parathyroid"],
  ["pharynx", "digestive", ["حلق", "مسیر مشترکی در پشت بینی و دهان برای عبور هوا و غذا."], ["Pharynx", "A passage behind the nose and mouth shared by food and air."], ["咽", "位于鼻腔和口腔后方、供空气和食物通过的通道。"], ["البلعوم", "ممر خلف الأنف والفم يمرّ عبره الهواء والطعام."], "Pharynx"],
  ["pineal", "endocrine", ["غدهٔ صنوبری", "غده‌ای در مغز که ملاتونین ترشح می‌کند."], ["Pineal gland", "A brain gland that secretes melatonin."], ["松果体", "位于脑内并分泌褪黑素的腺体。"], ["الغدة الصنوبرية", "غدة في الدماغ تفرز الميلاتونين."], "Pineal"],
  ["pituitary", "endocrine", ["غدهٔ هیپوفیز", "غده‌ای در پایهٔ مغز که چندین هورمون ترشح می‌کند."], ["Pituitary gland", "A gland at the base of the brain that secretes several hormones."], ["垂体", "位于脑底并分泌多种激素的腺体。"], ["الغدة النخامية", "غدة عند قاعدة الدماغ تفرز عدة هرمونات."], "Pituitary"],
  ["prostate", "reproductive", ["پروستات", "غده‌ای در دستگاه تناسلی مردانه که بخش ابتدایی مجرای ادرار را احاطه کرده است."], ["Prostate", "A gland in the male reproductive system around the upper urethra."], ["前列腺", "男性生殖系统中围绕尿道上段的腺体。"], ["البروستاتا", "غدة في الجهاز التناسلي الذكري تحيط بالجزء العلوي من الإحليل."], "Prostate"],
  ["salivary-glands", "digestive", ["غدد بزاقی", "غددی که بزاق را به داخل دهان ترشح می‌کنند."], ["Salivary glands", "Glands that secrete saliva into the mouth."], ["唾液腺", "向口腔分泌唾液的腺体。"], ["الغدد اللعابية", "غدد تفرز اللعاب داخل الفم."], "SalivaryGlands"],
  ["skeleton", "musculoskeletal", ["اسکلت", "چارچوب استخوانی بدن برای پشتیبانی و حفاظت."], ["Skeleton", "The body's bony framework for support and protection."], ["骨骼", "支撑并保护身体的骨性框架。"], ["الهيكل العظمي", "الإطار العظمي للجسم الذي يوفر الدعم والحماية."], "Skeleton"],
  ["skin", "integumentary", ["پوست", "بزرگ‌ترین اندام بدن و سد محافظ سطحی آن."], ["Skin", "The body's largest organ and its protective outer barrier."], ["皮肤", "人体最大的器官，也是身体的外部保护屏障。"], ["الجلد", "أكبر أعضاء الجسم وحاجزه الخارجي الواقي."], "Skin"],
  ["spinal-cord", "nervous", ["نخاع شوکی", "مسیر عصبی اصلی میان مغز و اعصاب محیطی."], ["Spinal cord", "The main neural pathway between the brain and peripheral nerves."], ["脊髓", "连接脑与周围神经的主要神经通路。"], ["الحبل الشوكي", "المسار العصبي الرئيسي بين الدماغ والأعصاب الطرفية."], "SpinalCord"],
  ["spleen", "immune", ["طحال", "اندامی در بخش چپ بالایی شکم که در فیلتر خون و ایمنی نقش دارد."], ["Spleen", "An upper-left abdominal organ involved in blood filtering and immunity."], ["脾", "位于左上腹并参与血液过滤和免疫的器官。"], ["الطحال", "عضو في الجزء العلوي الأيسر من البطن يشارك في ترشيح الدم والمناعة."], "Spleen"],
  ["stomach", "digestive", ["معده", "اندامی عضلانی که غذا را نگه می‌دارد و با شیرهٔ گوارشی مخلوط می‌کند."], ["Stomach", "A muscular organ that stores food and mixes it with digestive juices."], ["胃", "暂时储存食物并将其与消化液混合的肌性器官。"], ["المعدة", "عضو عضلي يخزن الطعام ويخلطه بالعصارات الهضمية."], "Stomach"],
  ["teeth", "digestive", ["دندان‌ها", "ساختارهای سخت دهان برای بریدن و آسیاب‌کردن غذا."], ["Teeth", "Hard structures in the mouth that cut and grind food."], ["牙齿", "用于切割和咀嚼食物的口腔硬组织。"], ["الأسنان", "تراكيب صلبة في الفم تقطع الطعام وتمضغه."], "Teeth"],
  ["thymus", "immune", ["تیموس", "اندامی در قفسهٔ سینه که در بلوغ لنفوسیت‌های T نقش دارد."], ["Thymus", "A chest organ involved in the maturation of T lymphocytes."], ["胸腺", "参与 T 淋巴细胞成熟的胸腔器官。"], ["الغدة الزعترية", "عضو في الصدر يشارك في نضج الخلايا اللمفاوية التائية."], "Thymus"],
  ["thyroid", "endocrine", ["غدهٔ تیروئید", "غده‌ای در جلوی گردن که هورمون‌های تیروئیدی تولید می‌کند."], ["Thyroid gland", "A gland at the front of the neck that produces thyroid hormones."], ["甲状腺", "位于颈前部并产生甲状腺激素的腺体。"], ["الغدة الدرقية", "غدة في مقدمة العنق تنتج هرمونات الغدة الدرقية."], "Thyroid"],
  ["tongue", "digestive", ["زبان", "اندام عضلانی دهان برای چشایی، جابه‌جایی غذا و گفتار."], ["Tongue", "A muscular oral organ involved in taste, moving food, and speech."], ["舌", "参与味觉、食物移动和语言表达的口腔肌性器官。"], ["اللسان", "عضو عضلي في الفم يشارك في التذوق وتحريك الطعام والكلام."], "Tongue"],
  ["uterus", "reproductive", ["رحم", "اندام عضلانی در دستگاه تناسلی زنانه."], ["Uterus", "A muscular organ in the female reproductive system."], ["子宫", "女性生殖系统中的肌性器官。"], ["الرحم", "عضو عضلي في الجهاز التناسلي الأنثوي."], "Uterus"],
  ["vessels", "circulatory", ["رگ‌های خونی", "شبکهٔ سرخرگ‌ها، سیاهرگ‌ها و مویرگ‌های بدن."], ["Blood vessels", "The body's network of arteries, veins, and capillaries."], ["血管", "由动脉、静脉和毛细血管组成的网络。"], ["الأوعية الدموية", "شبكة الجسم المكوّنة من الشرايين والأوردة والشعيرات الدموية."], "Vessels"],
  ["vestibular", "sensory", ["دستگاه دهلیزی", "بخش‌هایی از گوش درونی که به حس تعادل و جهت حرکت کمک می‌کنند."], ["Vestibular system", "Inner-ear structures that contribute to balance and sensing motion."], ["前庭系统", "内耳中参与平衡及运动感知的结构。"], ["الجهاز الدهليزي", "تراكيب في الأذن الداخلية تسهم في التوازن وإدراك الحركة."], "Vestibular"],
]

function modelLoader(id: AnatomyId, exportName: string) {
  const path = `/src/components/${id}.tsx`
  const importer = componentModules[path]
  if (!importer) {
    throw new Error(`Missing OrganUI component: ${path}`)
  }
  return () =>
    importer().then((module) => {
      if (!module[exportName]) {
        throw new Error(`Missing ${exportName} export from ${path}`)
      }
      return module
    })
}

export const anatomyCatalog: AnatomyEntry[] = organSeeds.map(([id, category, fa, en, zh, ar, exportName]) => ({
  id,
  category,
  name: { fa: fa[0], en: en[0], zh: zh[0], ar: ar[0] },
  description: { fa: fa[1], en: en[1], zh: zh[1], ar: ar[1] },
  module: modelLoader(id, exportName),
  exportName,
  modelName: `${exportName.charAt(0).toLowerCase()}${exportName.slice(1)}Model`,
}))

export type AnatomyComponent = LazyExoticComponent<ComponentType<AnatomyComponentProps>>

const anatomyComponents = new Map<AnatomyId, AnatomyComponent>(
  anatomyCatalog.map((entry) => [
    entry.id,
    lazy(async () => {
      const module = await entry.module()
      const component = module[entry.exportName]
      if (typeof component !== "function") {
        throw new Error(
          `Missing OrganUI component export "${entry.exportName}" for "${entry.id}".`,
        )
      }
      return { default: component as ComponentType<AnatomyComponentProps> }
    }),
  ]),
)

export function getAnatomyComponent(entry: AnatomyEntry): AnatomyComponent {
  const component = anatomyComponents.get(entry.id)
  if (!component) {
    throw new Error(`Missing OrganUI component for "${entry.id}".`)
  }
  return component
}

export async function getAnatomyModel(
  entry: AnatomyEntry,
): Promise<OrganModel> {
  const module = await entry.module()
  const model = module[entry.modelName]
  if (!model || typeof model !== "object") {
    throw new Error(`Missing OrganUI model data "${entry.modelName}".`)
  }
  const candidate = model as Partial<OrganModel>
  if (
    typeof candidate.name !== "string" ||
    typeof candidate.src !== "string" ||
    !Array.isArray(candidate.structures) ||
    !Array.isArray(candidate.views)
  ) {
    throw new Error(`Invalid OrganUI model data for "${entry.id}".`)
  }
  return model as OrganModel
}
