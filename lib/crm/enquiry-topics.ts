/**
 * Enquiry topic classifier (taxonomy ol-ci-1).
 *
 * GENERATED from open-limits-growth/src/lib/customer-intelligence.ts by
 * scripts/generate-website-classifier.ts. Do not edit by hand: regenerate, so the website and
 * Growth OS keep producing identical codes.
 *
 * Reads the enquiry text in memory and returns fixed CODES only. Nothing here stores, logs or
 * returns any wording from the enquiry. The codes are what is sent to GoHighLevel; the message
 * itself stays in the website database.
 */
type Definition = { code: string; patterns: string[] };
export const ENQUIRY_TOPICS_VERSION = "ol-ci-1";
const COST = "(?:\\bcost(?:s|ing)?\\b|\\bprices?\\b|pricing|\\bfees?\\b|\\brates?\\b|\\bquot(?:e|es|ation)\\b|how much|\\bbudget\\b|expensive|per (?:sqm|square|meter|metre)|تكلف|سعر|اسعار|كم (?:يكلف|تكلف|سعر|السعر)|بكم|ميزاني|عرض سعر)";
const SUBJECT = {
  "villa": "(?:villa|فيلا|فلل|فله)",
  "interior": "(?:interior|interiors|decor|ديكور|تصميم داخلي|داخلي)",
  "execution": "(?:execution|construction|contracting|build|fit[- ]?out|تنفيذ|بناء|مقاول|تشطيب)"
};
const TOPICS: Definition[] = [
  {
    "code": "VILLA_DESIGN_COST",
    "patterns": []
  },
  {
    "code": "INTERIOR_DESIGN_COST",
    "patterns": []
  },
  {
    "code": "EXECUTION_COST",
    "patterns": []
  },
  {
    "code": "PRICING",
    "patterns": [
      "(?:\\bcost(?:s|ing)?\\b|\\bprices?\\b|pricing|\\bfees?\\b|\\brates?\\b|\\bquot(?:e|es|ation)\\b|how much|\\bbudget\\b|expensive|per (?:sqm|square|meter|metre)|تكلف|سعر|اسعار|كم (?:يكلف|تكلف|سعر|السعر)|بكم|ميزاني|عرض سعر)"
    ]
  },
  {
    "code": "DESIGN_PROCESS",
    "patterns": [
      "(?:\\bprocess\\b|\\bsteps?\\b|\\bstages?\\b|\\bphases?\\b|how (?:do|does) (?:it|you|the design) work|how to start|where (?:do|to) (?:i|we) start|مراحل|خطوات|كيف (?:ابدا|نبدا|يتم)|طريقه العمل)"
    ]
  },
  {
    "code": "PROJECT_TIMELINE",
    "patterns": [
      "(?:how long|timeline|time ?frame|duration|deadline|when (?:can|will)|\\bweeks?\\b|\\bmonths?\\b|مده|كم (?:يستغرق|ياخذ|تاخذ|المده)|متي|وقت التنفيذ|الجدول الزمني)"
    ]
  },
  {
    "code": "MAJLIS",
    "patterns": [
      "(?:majlis|majles|مجلس|مجالس)"
    ]
  },
  {
    "code": "KITCHEN",
    "patterns": [
      "(?:kitchen|مطبخ|مطابخ)"
    ]
  },
  {
    "code": "BATHROOM",
    "patterns": [
      "(?:bathroom|washroom|toilet|حمام|حمامات|دوره مياه)"
    ]
  },
  {
    "code": "FACADE",
    "patterns": [
      "(?:facade|façade|exterior|elevation|واجه|خارجي)"
    ]
  },
  {
    "code": "LIGHTING",
    "patterns": [
      "(?:lighting|\\blights?\\b|chandelier|اضاءه|اناره|انوار|ثريا)"
    ]
  },
  {
    "code": "MATERIALS",
    "patterns": [
      "(?:materials?|finishes|marble|\\bstone\\b|\\bwood(?:en)?\\b|veneer|\\btiles?\\b|مواد|خامات|رخام|حجر|خشب|تشطيبات)"
    ]
  },
  {
    "code": "LANDSCAPING",
    "patterns": [
      "(?:landscap|garden|outdoor|\\bpool\\b|courtyard|حديقه|لاندسكيب|مسبح|فناء|خارجيه)"
    ]
  },
  {
    "code": "DESIGN_AND_BUILD",
    "patterns": [
      "(?:design (?:and|&|\\+) (?:build|execution|construction)|turn ?key|one company|full service|تسليم مفتاح|تصميم وتنفيذ|تصميم و تنفيذ)"
    ]
  },
  {
    "code": "RENOVATION",
    "patterns": [
      "(?:renovat|remodel|refurbish|upgrade|makeover|redesign|ترميم|تجديد|اعاده تصميم)"
    ]
  },
  {
    "code": "TECHNICAL_DRAWINGS",
    "patterns": [
      "(?:technical drawings?|shop drawings?|working drawings?|blueprints?|autocad|cad\\b|مخططات|رسومات (?:تنفيذيه|هندسيه)|شوب دروينج)"
    ]
  },
  {
    "code": "FURNITURE",
    "patterns": [
      "(?:furniture|ff&e|sofa|bespoke|custom(?:-| )made|اثاث|كنب|تفصيل)"
    ]
  },
  {
    "code": "CONSULTATION",
    "patterns": [
      "(?:consultation|appointment|meeting|\\bvisit\\b|call me|\\bbook(?:ing)?\\b|استشاره|موعد|اجتماع|زياره|معاينه)"
    ]
  },
  {
    "code": "VILLA_DESIGN",
    "patterns": [
      "(?:villa|فيلا|فلل|فله)"
    ]
  },
  {
    "code": "INTERIOR_DESIGN",
    "patterns": [
      "(?:interior|interiors|decor|ديكور|تصميم داخلي|داخلي)"
    ]
  },
  {
    "code": "CONSTRUCTION",
    "patterns": [
      "(?:execution|construction|contracting|build|fit[- ]?out|تنفيذ|بناء|مقاول|تشطيب)"
    ]
  },
  {
    "code": "COMMERCIAL_FITOUT",
    "patterns": [
      "(?:\\boffices?\\b|commercial|\\bshop\\b(?! drawings)|retail|clinic|showroom fit|مكتب|تجاري|محل|عياده)"
    ]
  },
  {
    "code": "APARTMENT_INTERIOR",
    "patterns": [
      "(?:apartment|\\bflat\\b|penthouse|شقه|شقق|بنتهاوس)"
    ]
  },
  {
    "code": "HOSPITALITY",
    "patterns": [
      "(?:hotel|restaurant|\\bcafe\\b|café|lounge|فندق|مطعم|كافيه|مقهي)"
    ]
  }
];
const PAINS: Definition[] = [
  {
    "code": "BUDGET_UNCERTAINTY",
    "patterns": [
      "(?:not sure (?:about|of) (?:the )?(?:budget|cost)|within (?:my|our) budget|afford|too expensive|over ?budget|limited budget|غالي|ميزانيه محدوده|ما اعرف التكلفه|فوق الميزانيه)"
    ]
  },
  {
    "code": "TIMELINE_CONCERN",
    "patterns": [
      "(?:urgent|asap|as soon as|delay|\\blate\\b|deadline|quickly|مستعجل|باسرع|تاخير|تاخر)"
    ]
  },
  {
    "code": "EXECUTION_QUALITY_FEAR",
    "patterns": [
      "(?:bad (?:execution|work|finishing)|poor (?:quality|execution|work)|not as (?:the )?design|different from (?:the )?(?:design|render)|تنفيذ سيء|شغل سيء|مو مثل التصميم|غير عن التصميم)"
    ]
  },
  {
    "code": "DESIGN_QUALITY",
    "patterns": [
      "(?:unique|not generic|high[- ]end|luxury|premium|فخم|فاخر|راقي|مميز)"
    ]
  },
  {
    "code": "MATERIAL_QUALITY",
    "patterns": [
      "(?:quality (?:of )?materials?|durable|original materials?|cheap materials?|جوده (?:المواد|الخامات)|خامات اصليه)"
    ]
  },
  {
    "code": "COORDINATION",
    "patterns": [
      "(?:coordinat|too many (?:contractors|suppliers)|manage (?:the )?(?:contractors|project)|project management|تنسيق|اداره المشروع)"
    ]
  },
  {
    "code": "CONTRACTOR_RELIABILITY",
    "patterns": [
      "(?:contractor (?:left|disappeared|problem|issue)|previous contractor|unreliable|\\btrust(?:ed|worthy)?\\b|المقاول (?:السابق|ترك|مشكله)|موثوق|ثقه)"
    ]
  },
  {
    "code": "TECHNICAL_DRAWINGS_GAP",
    "patterns": [
      "(?:no drawings|without drawings|only (?:a )?(?:3d|render)|need (?:the )?drawings|بدون مخططات|ما عندي مخططات|احتاج مخططات)"
    ]
  },
  {
    "code": "DESIGN_REVISIONS",
    "patterns": [
      "(?:revisions?|changes? (?:to|in) (?:the )?design|modify (?:the )?design|تعديلات|تعديل التصميم)"
    ]
  },
  {
    "code": "COMMUNICATION",
    "patterns": [
      "(?:no (?:reply|response|answer)|not respond|communication|follow[- ]?up|ما (?:احد )?رد|تواصل|متابعه)"
    ]
  },
  {
    "code": "TURNKEY_NEED",
    "patterns": [
      "(?:turn ?key|everything (?:from|by) (?:one|you)|one (?:company|team|contract)|تسليم مفتاح|كل شي عليكم|شركه واحده)"
    ]
  }
];
const SERVICES: Definition[] = [
  {
    "code": "DESIGN_ONLY",
    "patterns": [
      "(?:design only|only (?:the )?design|just (?:the )?design|تصميم فقط|بس تصميم)"
    ]
  },
  {
    "code": "DESIGN_AND_BUILD",
    "patterns": [
      "(?:design (?:and|&|\\+) (?:build|execution|construction)|turn ?key|تسليم مفتاح|تصميم وتنفيذ|تصميم و تنفيذ)"
    ]
  },
  {
    "code": "EXECUTION_ONLY",
    "patterns": [
      "(?:execution only|only (?:the )?execution|have (?:the )?(?:design|drawings) (?:ready|already)|تنفيذ فقط|التصميم جاهز|المخططات جاهزه)"
    ]
  },
  {
    "code": "NEW_BUILD",
    "patterns": [
      "(?:new (?:villa|build|house|home|construction)|\\bplot\\b|\\bland\\b|under construction|from scratch|فيلا جديده|ارض|قيد الانشاء|بناء جديد)"
    ]
  },
  {
    "code": "RENOVATION",
    "patterns": [
      "(?:renovat|remodel|refurbish|ترميم|تجديد)"
    ]
  },
  {
    "code": "DEVELOPER",
    "patterns": [
      "(?:developer|compound|\\btowers?\\b|multiple (?:villas|units)|\\d+ (?:villas|units|apartments)|مطور|مجمع|برج|عده فلل)"
    ]
  }
];

const CODE = /^[A-Z][A-Z0-9_]{1,39}$/;

/** Arabic normalisation: strip diacritics/tatweel, unify alef, yeh and teh marbuta forms. */
export function normalizeText(text: string) {
  return text.normalize("NFKC").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}

/** Removes direct identifiers before analysis (defence in depth: the output is codes only). */
export function redactPii(text: string) {
  return text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[EMAIL]")
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, "[LINK]")
    .replace(/(?:\+|00)?\d[\d\s().-]{6,}\d/g, "[PHONE]")
    .replace(/@[A-Za-z0-9_.]{2,30}/g, "[HANDLE]")
    .replace(/\bmy name is\s+(?:[\p{L}'-]+\s?){1,3}/giu, "[NAME] ")
    .replace(/\b(?:[Ii] am|[Ii]'m|[Tt]his is|[Mm]rs?\.?|[Mm]s\.?|[Dd]r\.?|[Ee]ng\.?)\s+(?:[A-Z][\p{L}'-]+\s?){1,3}/gu, "[NAME] ")
    .replace(/(?:اسمي|انا اسمي|أنا اسمي|معك|المهندس|السيد|السيدة|الدكتور)\s+[\p{Script=Arabic}]+(?:\s+[\p{Script=Arabic}]+)?/gu, "[NAME]")
    .replace(/\d{5,}/g, "[NUMBER]");
}

const compile = (definitions: Definition[]) =>
  definitions.map((d) => ({ code: d.code, regex: d.patterns.length ? new RegExp(d.patterns.join("|"), "iu") : null }));
const compiled = { topics: compile(TOPICS), pains: compile(PAINS), services: compile(SERVICES) };
const costRegex = new RegExp(COST, "iu");
const subjectRegex = { villa: new RegExp(SUBJECT.villa, "iu"), interior: new RegExp(SUBJECT.interior, "iu"), execution: new RegExp(SUBJECT.execution, "iu") };

export type EnquirySignals = { topics: string[]; pains: string[]; services: string[] };

/** Topic, pain-point and service codes for one enquiry text. Deterministic; no network, no AI provider. */
export function extractEnquirySignals(raw: string): EnquirySignals {
  const text = normalizeText(redactPii(raw.slice(0, 5000)));
  const match = (set: typeof compiled.topics) => set.filter((d) => d.regex?.test(text)).map((d) => d.code);
  const topics = new Set(match(compiled.topics));
  if (costRegex.test(text)) {
    const specific: string[] = [];
    const execution = subjectRegex.execution.test(text), design = /design|تصميم/u.test(text);
    if (execution) specific.push("EXECUTION_COST");
    if (subjectRegex.villa.test(text) && (!execution || design)) specific.push("VILLA_DESIGN_COST");
    if (subjectRegex.interior.test(text)) specific.push("INTERIOR_DESIGN_COST");
    if (specific.length) { topics.delete("PRICING"); for (const code of specific) topics.add(code); }
  }
  return { topics: [...topics].sort(), pains: match(compiled.pains).sort(), services: match(compiled.services).sort() };
}

/** Compact, code-only field value, e.g. `v1|T:MAJLIS,LIGHTING|P:BUDGET_UNCERTAINTY|S:RENOVATION`. */
export function encodeSignalField(signals: EnquirySignals) {
  const part = (key: string, codes: string[]) => `${key}:${codes.filter((c) => CODE.test(c)).slice(0, 12).join(",")}`;
  return ["v1", part("T", signals.topics), part("P", signals.pains), part("S", signals.services)].join("|");
}
