"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, Globe2, Menu, X } from "lucide-react";
import RegionalMap from "@/components/RegionalMap";

type Lang = "tn" | "ar" | "fr" | "en";
// eslint-disable-next-line @typescript-eslint/no-explicit-any

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const copy: Record<Lang, any> = {
  tn: {},
  en: {
    nav: ["Our dates", "Our story", "Quality", "Packaging"],
    eyebrow: "From the heart of Tunisia",
    titleA: "The taste of", titleB: "an oasis.", intro: "Carefully selected Tunisian dates, thoughtfully prepared and packed for partners around the world.",
    explore: "Explore our dates", quote: "Request a wholesale quote",
    productsEyebrow: "Our selection", productsTitle: "A harvest worth sharing.", productsIntro: "A considered selection of Tunisian date varieties, prepared for professional buyers and export markets.",
    varieties: [
      ["Deglet Nour", "The radiant, naturally translucent date known as the queen of dates.", "Flagship variety"],
      ["Allig", "A rich, dark date with a soft texture and a deep, caramel-like taste.", "Traditional variety"],
      ["Kenta", "A golden-toned Tunisian date with a delicate sweetness.", "Seasonal selection"]
    ],
    storyEyebrow: "Rooted in Nefzaoua", storyTitle: "Where the desert gives its sweetest gift.", storyText: "In southern Tunisia, the Nefzaoua region is shaped by palm groves, warm light and generations of date-growing knowledge. NEFZAOUA DATES brings this heritage to a modern wholesale and export experience — with careful selection, clear specifications and packaging designed for the journey.",
    stats: [["01", "Tunisian origin"], ["05–20 kg", "Export cartons"], ["Bulk orders", "Wholesale service"]],
    qualityEyebrow: "Our promise", qualityTitle: "Care in every detail.",
    quality: [["01", "Careful selection", "Product selection guided by variety, appearance, size and the agreed grade."], ["02", "Thoughtful packing", "Food-contact inner packaging and sturdy cartons, prepared to match each order."], ["03", "Traceable batches", "Batch identification and clear packing details, subject to the final product specification."]],
    packEyebrow: "Prepared for the journey", packTitle: "Packaging with purpose.", packText: "A clean, confident presentation for wholesale partners. Carton sizes are designed around practical export quantities, with final pack specifications confirmed for each order.",
    quoteEyebrow: "Let's work together", quoteTitle: "Tell us what your market needs.", quoteText: "Share your destination, preferred variety and volume. Our team can prepare a tailored wholesale quotation.",
    country: "Destination country", selectCountry: "Choose a country", variety: "Date variety", chooseVariety: "Choose a variety", size: "Carton size", cartons: "Number of cartons", name: "Your name", email: "Business email", company: "Company", notes: "Additional requirements", notesPlaceholder: "Grade, packaging, target delivery window…", totalWeight: "Estimated total weight", submit: "Prepare quote request", quoteHint: "No public prices are shown. Final pricing depends on variety, grade, volume, packaging and destination.",
    footerText: "Tunisian dates, thoughtfully selected and prepared for wholesale partners around the world.", quickLinks: "Explore", contact: "Wholesale enquiries", rights: "All rights reserved.",
    copied: "Your quote request has been copied. Paste it into your email or business message to send it to us.", copyFail: "Please copy the quote details from the form and send them to your supplier contact."
  },
  fr: {
    nav: ["Nos dattes", "Notre histoire", "Qualité", "Emballage"],
    eyebrow: "Au cœur de la Tunisie",
    titleA: "Le goût d’une", titleB: "oasis.", intro: "Des dattes tunisiennes soigneusement sélectionnées, préparées et conditionnées pour nos partenaires dans le monde entier.",
    explore: "Découvrir nos dattes", quote: "Demander un devis grossiste",
    productsEyebrow: "Notre sélection", productsTitle: "Une récolte à partager.", productsIntro: "Une sélection de variétés tunisiennes destinée aux acheteurs professionnels et aux marchés d’exportation.",
    varieties: [
      ["Deglet Nour", "La datte lumineuse et naturellement translucide, reine des dattes.", "Variété phare"],
      ["Allig", "Une datte brune, généreuse et moelleuse aux notes profondes.", "Variété traditionnelle"],
      ["Kenta", "Une datte tunisienne dorée à la douceur délicate.", "Sélection saisonnière"]
    ],
    storyEyebrow: "Enracinés à Nefzaoua", storyTitle: "Là où le désert offre son plus doux cadeau.", storyText: "Dans le sud tunisien, la région de Nefzaoua est façonnée par les palmeraies, la lumière et des générations de savoir-faire. NEFZAOUA DATES fait vivre cet héritage dans une expérience moderne de vente en gros et d’exportation, fondée sur la sélection, la clarté et un emballage adapté au transport.",
    stats: [["01", "Origine tunisienne"], ["05–20 kg", "Cartons export"], ["Commandes en volume", "Service grossiste"]],
    qualityEyebrow: "Notre engagement", qualityTitle: "Le soin dans chaque détail.",
    quality: [["01", "Sélection attentive", "Sélection selon la variété, l’aspect, le calibre et le grade convenu."], ["02", "Conditionnement soigné", "Emballage intérieur apte au contact alimentaire et cartons résistants, selon la commande."], ["03", "Lots identifiables", "Identification des lots et informations de conditionnement, selon la spécification finale."]],
    packEyebrow: "Prêts pour le voyage", packTitle: "Un emballage qui a du sens.", packText: "Une présentation sobre et professionnelle pour les partenaires grossistes. Les formats sont pensés pour l’export, avec les spécifications finales confirmées pour chaque commande.",
    quoteEyebrow: "Collaborons", quoteTitle: "Parlons des besoins de votre marché.", quoteText: "Indiquez votre destination, la variété et le volume souhaités. Nous préparerons une offre de gros adaptée.",
    country: "Pays de destination", selectCountry: "Choisir un pays", variety: "Variété", chooseVariety: "Choisir une variété", size: "Format du carton", cartons: "Nombre de cartons", name: "Votre nom", email: "E-mail professionnel", company: "Entreprise", notes: "Besoins complémentaires", notesPlaceholder: "Calibre, emballage, délai souhaité…", totalWeight: "Poids total estimé", submit: "Préparer la demande", quoteHint: "Aucun prix public n’est affiché. Le tarif dépend de la variété, du grade, du volume, de l’emballage et de la destination.",
    footerText: "Des dattes tunisiennes sélectionnées avec soin pour les partenaires grossistes du monde entier.", quickLinks: "Découvrir", contact: "Demandes grossistes", rights: "Tous droits réservés.",
    copied: "Votre demande a été copiée. Collez-la dans votre e-mail ou votre message professionnel pour nous l’envoyer.", copyFail: "Veuillez copier les détails du devis et les envoyer à votre contact fournisseur."
  },
  ar: {
    nav: ["منتجاتنا", "قصتنا", "الجودة", "التعليب"],
    eyebrow: "من قلب تونس",
    titleA: "مذاق", titleB: "الواحة.", intro: "تمور تونسية مختارة بعناية، مجهزة ومعلبة لتصل إلى شركائنا في مختلف أنحاء العالم.",
    explore: "اكتشف تمورنا", quote: "اطلب عرض سعر بالجملة",
    productsEyebrow: "اختياراتنا", productsTitle: "محصول يستحق المشاركة.", productsIntro: "تشكيلة من أصناف التمور التونسية موجهة للمشترين المحترفين وأسواق التصدير.",
    varieties: [
      ["دقلة نور", "الصنف التونسي المعروف بلونه الذهبي وشفافيته الطبيعية.", "الصنف الرئيسي"],
      ["العليق", "تمر داكن غني القوام وذو مذاق عميق.", "صنف تقليدي"],
      ["الكنتة", "تمر تونسي بلون ذهبي وحلاوة رقيقة.", "اختيار موسمي"]
    ],
    storyEyebrow: "جذورنا في نفزاوة", storyTitle: "حيث تمنحنا الصحراء أطيب خيراتها.", storyText: "في الجنوب التونسي، تتشكل منطقة نفزاوة من واحات النخيل والضوء الدافئ وخبرة أجيال في زراعة التمور. تجمع NEFZAOUA DATES هذا الإرث مع تجربة عصرية للبيع بالجملة والتصدير، تقوم على الاختيار الدقيق والمواصفات الواضحة والتغليف الملائم للنقل.",
    stats: [["01", "منشأ تونسي"], ["05–20 كغ", "علب تصدير"], ["كميات تجارية", "خدمة البيع بالجملة"]],
    qualityEyebrow: "التزامنا", qualityTitle: "عناية في كل تفصيل.",
    quality: [["01", "اختيار دقيق", "اختيار المنتجات حسب الصنف والمظهر والحجم والدرجة المتفق عليها."], ["02", "تعليب مدروس", "تغليف داخلي ملائم لملامسة الغذاء وعلب كرتونية متينة حسب الطلب."], ["03", "تتبع الدفعات", "ترقيم الدفعات وبيانات التعليب وفق المواصفات النهائية للمنتج."]],
    packEyebrow: "جاهزة للرحلة", packTitle: "تغليف يليق بمنتجنا.", packText: "تصميم أنيق واحترافي لشركائنا في تجارة الجملة. أحجام العلب مناسبة لكميات التصدير، مع تأكيد تفاصيل التغليف لكل طلبية.",
    quoteEyebrow: "لنبنِ شراكة", quoteTitle: "أخبرنا بما يحتاجه سوقك.", quoteText: "حدد بلد الوجهة والصنف والكمية المطلوبة، وسنجهز لك عرض أسعار تجارياً مناسباً.",
    country: "بلد الشحن", selectCountry: "اختر البلد", variety: "صنف التمور", chooseVariety: "اختر الصنف", size: "وزن العلبة", cartons: "عدد العلب", name: "الاسم", email: "البريد الإلكتروني المهني", company: "الشركة", notes: "متطلبات إضافية", notesPlaceholder: "الحجم، نوع التغليف، موعد التسليم…", totalWeight: "الوزن الإجمالي التقديري", submit: "إعداد طلب عرض السعر", quoteHint: "لا نعرض أسعاراً عامة. السعر النهائي حسب الصنف والجودة والكمية والتغليف وبلد الشحن.",
    footerText: "تمور تونسية مختارة بعناية ومجهزة لشركاء البيع بالجملة في العالم.", quickLinks: "استكشف", contact: "طلبات البيع بالجملة", rights: "جميع الحقوق محفوظة.",
    copied: "تم نسخ طلب عرض السعر. يمكنك لصقه في بريدك الإلكتروني أو رسالة عمل لإرساله.", copyFail: "انسخ تفاصيل الطلب وأرسلها إلى جهة التواصل التجارية.",
  }
};

copy.tn = {
  ...copy.ar,
  nav: ["التمور متاعنا", "حكايتنا", "الجودة", "التعليب"],
  eyebrow: "من ڨلب تونس", titleA: "مذاق", titleB: "الواحة.",
  intro: "تمور تونسية مختارة بعناية، نحضّروها ونعلّبوها باش توصلكم وين ما كنتوا.",
  explore: "اكتشف تمورنا", quote: "اطلب عرض أسعار للكميات التجارية",
  productsEyebrow: "اختياراتنا", productsTitle: "خير التمر من أرضنا.", productsIntro: "أصناف تونسية مختارة من أجود التمور، محضّرة للناس اللي تحب الجودة وللأسواق العالمية.",
  varieties: [
    ["دقلة نور", "تمر ذهبي وشفاف بطبيعته، معروف بلي هو ملك التمور.", "الصنف المميّز"],
    ["العليق", "تمر غامق، طري ومذاقو غني.", "صنف تقليدي"],
    ["الكنتة", "تمر تونسي ذهبي بحلاوة خفيفة.", "اختيار موسمي"]
  ],
  storyEyebrow: "جذورنا في نفزاوة", storyTitle: "من أرض الواحات يجي أحلى الخير.",
  storyText: "في الجنوب التونسي، نفزاوة معروفة بواحات النخيل وبخبرة أجيال في زراعة التمور. NEFZAOUA DATES تجيبلكم الحكاية هاذي في تجربة عصرية، باختيار مدروس ومواصفات واضحة وتعليب يحافظ على المنتوج في الطريق.",
  stats: [["01", "أصل تونسي"], ["05–20 كغ", "علب للتصدير"], ["كميات كبيرة", "خدمة تجارية"]],
  qualityEyebrow: "وعدنا ليكم", qualityTitle: "الجودة في كل تفصيل.",
  quality: [["01", "اختيار بعناية", "نختاروا التمور حسب الصنف والمظهر والحجم والدرجة المتفق عليها."], ["02", "تعليب يشرّف", "تغليف داخلي صالح لملامسة الغذاء وعلب كرتون متينة حسب الطلب."], ["03", "تتبّع الدفعات", "كل دفعة عندها بيانات تعريف وتعليب حسب مواصفات المنتوج النهائية."]],
  packEyebrow: "جاهزة للطريق", packTitle: "تعليب يليق بتمورنا.", packText: "تقديم أنيق واحترافي لشركائنا. أحجام العلب مناسبة للكميات التجارية والتصدير، وتفاصيل التعليب نتفقوا عليها مع كل طلبية.",
  quoteEyebrow: "خلّينا نخدموا مع بعضنا", quoteTitle: "قلّنا شنوة يحتاج سوقك.", quoteText: "اختار بلد التوصيل والصنف والكمية، ونحضّرولك عرض أسعار على قياس طلبك.",
  country: "بلد التوصيل", selectCountry: "اختار البلد", variety: "صنف التمور", chooseVariety: "اختار الصنف", size: "حجم العلبة", cartons: "عدد العلب", name: "اسمك", email: "البريد الإلكتروني المهني", company: "الشركة", notes: "طلبات إضافية", notesPlaceholder: "الحجم، التعليب، وقت التوصيل اللي يناسبك…", totalWeight: "الوزن الجملي التقريبي", submit: "حضّر طلب عرض الأسعار", quoteHint: "الأسعار موش معروضة للعموم. السعر النهائي يتحدّد حسب الصنف والجودة والكمية والتعليب وبلد التوصيل.",
  footerText: "تمور تونسية مختارة بعناية ومحضّرة لشركائنا في التجارة من تونس للعالم.", quickLinks: "اكتشف", contact: "طلبات الكميات التجارية", rights: "كل الحقوق محفوظة.",
  copied: "نسخنالك طلب عرض الأسعار. الصقو في إيميل ولا رسالة وابعتو لينا.", copyFail: "انسخ تفاصيل الطلب وابعثهالنا في رسالة."
};

const products = [
  { key: 0, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dattes%20deglet%20from%20Biskra.jpg", alt: "Tunisian Deglet Nour dates from Kebili", source: "Wikimedia Commons · M. Dhifallah", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dattes_deglet_from_Biskra.jpg" },
  { key: 1, image: "https://www.thehouseofdates.com/site/wp-content/uploads/2016/09/alig-1.jpg", alt: "Allig Tunisian dates, dark mahogany colour", source: "House of Dates Tunisia", sourceUrl: "https://www.thehouseofdates.com/site/varieties/" },
  { key: 2, image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dattes%20Kenta.JPG", alt: "Kenta Tunisian dates", source: "Wikimedia Commons · Madhif", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dattes_Kenta.JPG" }
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const shopCopy: Record<Lang, any> = {
  tn: {},
  en: { shop: "Shop now", shopIntro: "Choose your variety, add cartons to your basket and see your total instantly.", add: "Add to cart", size: "Carton size", cart: "Your basket", empty: "Your basket is empty. Add a carton from one of the varieties above.", weight: "Net date weight", rate: "Price per kg", subtotal: "Estimated total", reference: "Reference price", discount: "Saving", packaging: "Packaging preference", standard: "Standard packaging", shrink: "Shrink wrap", secure: "Secure packaging", packagingNote: "Any additional packaging cost will be confirmed before order acceptance.", wholesale: "Looking for wholesale quantities? Request a quote here.", remove: "Remove", send: "Copy order request", copied: "Order details copied. Send them to NEFZAOUA DATES to confirm availability and delivery.", tier: "Price per kg is based on the total net weight in your basket. Final order confirmation is required; online payment is not enabled yet." },
  fr: { shop: "Acheter maintenant", shopIntro: "Choisissez votre variété, ajoutez des cartons au panier et consultez le total instantanément.", add: "Ajouter au panier", size: "Format du carton", cart: "Votre panier", empty: "Votre panier est vide. Ajoutez un carton parmi les variétés ci-dessus.", weight: "Poids net des dattes", rate: "Prix au kg", subtotal: "Total estimatif", reference: "Prix de référence", discount: "Économie", packaging: "Préférence d’emballage", standard: "Emballage standard", shrink: "Film rétractable", secure: "Emballage sécurisé", packagingNote: "Tout coût supplémentaire d’emballage sera confirmé avant acceptation de la commande.", wholesale: "Vous recherchez des quantités commerciales ? Demandez un devis ici.", remove: "Retirer", send: "Copier la demande", copied: "Les détails de la commande ont été copiés. Envoyez-les à NEFZAOUA DATES pour confirmer la disponibilité et la livraison.", tier: "Le prix au kg dépend du poids net total de votre panier. La commande doit être confirmée ; le paiement en ligne n’est pas encore activé." },
  ar: { shop: "اطلب الآن", shopIntro: "اختر صنف التمور وحجم العلبة وأضفها إلى السلة لمشاهدة المجموع مباشرة.", add: "أضف إلى السلة", size: "وزن العلبة", cart: "سلة مشترياتك", empty: "السلة فارغة. أضف علبة من أحد الأصناف أعلاه.", weight: "الوزن الصافي للتمور", rate: "السعر للكيلوغرام", subtotal: "المجموع التقديري", reference: "السعر المرجعي", discount: "التوفير", packaging: "اختيار التغليف", standard: "التغليف العادي", shrink: "التغليف الحراري", secure: "التغليف الآمن", packagingNote: "يتم تأكيد أي تكلفة إضافية للتغليف قبل قبول الطلب.", wholesale: "تريد كميات تجارية؟ اطلب من هنا", remove: "حذف", send: "نسخ طلب الشراء", copied: "تم نسخ تفاصيل الطلب. أرسلها إلى NEFZAOUA DATES لتأكيد التوفر والتوصيل.", tier: "يُحسب سعر الكيلوغرام حسب الوزن الصافي الإجمالي في السلة. يلزم تأكيد الطلب؛ الدفع الإلكتروني غير متاح حالياً." }
};

shopCopy.tn = {
  ...shopCopy.ar,
  shop: "اطلب توّة", shopIntro: "اختار الصنف وحجم العلبة، زيدها للسلة وشوف المجموع في الحين.",
  add: "زيد للسلة", size: "حجم العلبة", cart: "السلة متاعك", empty: "السلة مازالت فارغة. اختار علبة من الأصناف اللي فوق.",
  weight: "الوزن الصافي للتمر", rate: "السوم للكيلو", subtotal: "المجموع التقريبي", reference: "السوم قبل التخفيض", discount: "قدّاش وفّرت",
  packaging: "اختار التعليب", standard: "تعليب عادي", shrink: "تعليب حراري", secure: "تعليب آمن",
  packagingNote: "كان فما معلوم إضافي للتعليب، نأكدوهولك قبل ما نقبلوا الطلبية.",
  wholesale: "تحب كميات تجارية؟ اطلب من غادي.", remove: "فسخ", send: "انسخ طلب الشراء",
  copied: "نسخنالك تفاصيل الطلبية. ابعثهالنا باش نأكدولك التوفّر والتوصيل.",
  tier: "سوم الكيلو يتحسب على الوزن الصافي الجملي متاع السلة. الطلبية يلزمها تأكيد؛ الخلاص أونلاين موش مفعّل توّة."
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const productProfiles: any[] = [
  {
    ar: { texture: "لون ذهبي شبه شفاف، قوام طري ومذاق متوازن.", benefits: ["مصدر للطاقة من السكريات الطبيعية.", "الألياف الغذائية تساهم في دعم انتظام الهضم.", "يوفر البوتاسيوم والمغنيسيوم."], usage: "مناسب للاستهلاك اليومي، الضيافة والتقديم الفاخر." },
    fr: { texture: "Teinte blonde translucide, chair tendre et saveur équilibrée.", benefits: ["Apporte de l’énergie grâce à ses glucides naturels.", "Les fibres contribuent au fonctionnement normal de la digestion.", "Apporte notamment du potassium et du magnésium."], usage: "Pour la consommation quotidienne, l’accueil et les présentations premium." },
    en: { texture: "Translucent golden colour, tender flesh and balanced sweetness.", benefits: ["Provides energy from naturally occurring carbohydrates.", "Dietary fibre contributes to normal digestive function.", "Provides potassium and magnesium."], usage: "For everyday enjoyment, hospitality and premium serving." }
  },
  {
    ar: { texture: "لون بني داكن مائل للماهوجني، قوام لين وشبه جاف وحلاوة غنية.", benefits: ["يوفر طاقة من الكربوهيدرات الطبيعية.", "يحتوي على ألياف غذائية.", "يساهم في مدّ الجسم بالبوتاسيوم."], usage: "مناسب للاستهلاك المباشر والاستعمال في الحلويات والمطبخ." },
    fr: { texture: "Brun acajou foncé, chair souple semi-sèche et douceur généreuse.", benefits: ["Apporte de l’énergie issue des glucides naturels.", "Contient des fibres alimentaires.", "Contribue aux apports en potassium."], usage: "À déguster tel quel ou à utiliser en pâtisserie et en cuisine." },
    en: { texture: "Dark mahogany colour, soft semi-dry flesh and rich sweetness.", benefits: ["Provides energy from natural carbohydrates.", "Contains dietary fibre.", "Contributes potassium to the diet."], usage: "Enjoy as a snack or use in baking and cooking." }
  },
  {
    ar: { texture: "لون ذهبي فاتح، قوام نصف طري وحلاوة أخف من بعض الأصناف الأخرى.", benefits: ["مصدر للكربوهيدرات الطبيعية والطاقة.", "يحتوي على الألياف الغذائية.", "يوفر معادن من بينها البوتاسيوم."], usage: "مناسب للتناول اليومي والتقديم مع القهوة أو في وصفات الحلويات." },
    fr: { texture: "Couleur or clair, texture mi-moelleuse et douceur plus légère.", benefits: ["Source de glucides naturellement présents et d’énergie.", "Contient des fibres alimentaires.", "Apporte des minéraux, dont le potassium."], usage: "Pour la dégustation quotidienne, avec le café ou en dessert." },
    en: { texture: "Light golden colour, semi-soft texture and a gentler sweetness.", benefits: ["A source of naturally occurring carbohydrates and energy.", "Contains dietary fibre.", "Provides minerals including potassium."], usage: "For everyday snacking, serving with coffee or in desserts." }
  }
];
productProfiles.forEach((profile) => {
  profile.tn = {
    ...profile.ar,
    texture: "لون وقوام ومذاق يميّزوا الصنف هذا.",
    benefits: ["يعطي طاقة من السكريات الطبيعية.", "فيه ألياف غذائية.", "يوفّر معادن من بينها البوتاسيوم."],
    usage: "ينجم يتاكل وحدو، مع القهوة ولا يدخل في وصفات الحلويات."
  };
});

export default function Home() {
  const [lang, setLang] = useState<Lang>("tn");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);
  const [cart, setCart] = useState<{ productKey: number; size: number; qty: number }[]>([]);
  const [packSizes, setPackSizes] = useState<Record<number, number>>({ 0: 5, 1: 5, 2: 5 });
  const [packaging, setPackaging] = useState("standard");
  const [cartNotice, setCartNotice] = useState("");
  const [country, setCountry] = useState("");
  const [variety, setVariety] = useState("");
  const [size, setSize] = useState("20");
  const [cartons, setCartons] = useState(10);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [notice, setNotice] = useState("");
  const t = copy[lang];
  const minimumCartons = Math.ceil(200 / Number(size));
  const weight = useMemo(() => Number(size) * Math.max(minimumCartons, Number(cartons) || minimumCartons), [size, cartons, minimumCartons]);
  const rtl = lang === "ar" || lang === "tn";
  useEffect(() => {
    document.documentElement.lang = lang === "tn" ? "ar-TN" : lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);
  const shop = shopCopy[lang];
  const totalWeight = cart.reduce((sum, item) => sum + item.size * item.qty, 0);
  const pricePerKg = totalWeight >= 20 ? 8 : totalWeight > 10 ? 12 : 15;
  const orderTotal = Math.round(totalWeight * pricePerKg * 10) / 10;
  const referenceTotal = Math.round(orderTotal * 1.3 * 10) / 10;
  const discountPercent = referenceTotal > 0 ? Math.round((1 - orderTotal / referenceTotal) * 100) : 0;
  const currency = (lang === "ar" || lang === "tn") ? "د.ت" : "TND";
  function addToCart(productKey: number) {
    const selectedSize = packSizes[productKey] || 5;
    setCart(current => {
      const existing = current.find(item => item.productKey === productKey && item.size === selectedSize);
      return existing ? current.map(item => item === existing ? { ...item, qty: item.qty + 1 } : item) : [...current, { productKey, size: selectedSize, qty: 1 }];
    });
    setCartNotice("");
  }
  function updateCartQty(index: number, delta: number) {
    setCart(current => current.map((item, i) => i === index ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
  }
  async function copyCartRequest() {
    const lines = cart.map(item => t.varieties[item.productKey][0] + " — " + item.size + " kg × " + item.qty);
    const message = ["NEFZAOUA DATES — ORDER REQUEST", ...lines, "Net date weight: " + totalWeight + " kg", "Price per kg: " + pricePerKg + " TND", "Estimated total: " + orderTotal.toFixed(1) + " TND", "Packaging: " + packaging, "Please confirm availability, final packaging cost and delivery."].join("\n");
    try { await navigator.clipboard.writeText(message); setCartNotice(shop.copied); } catch { setCartNotice(message); }
  }

  async function prepareQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = [
      "NEFZAOUA DATES — WHOLESALE ENQUIRY",
      `Name: ${name}`, `Company: ${company}`, `Email: ${email}`,
      `Destination: ${country}`, `Variety: ${variety}`,
      `Carton size: ${size} kg`, `Cartons: ${cartons}`, `Estimated total: ${weight} kg`,
      `Additional requirements: ${notes || "—"}`
    ].join("\n");
    try {
      await navigator.clipboard.writeText(message);
      setNotice(t.copied);
    } catch {
      setNotice(t.copyFail + "\n\n" + message);
    }
  }

  return (
    <main className={`site-shell ${rtl ? "lang-ar" : ""}`} dir={rtl ? "rtl" : "ltr"}>
      <header className="absolute z-20 top-0 left-0 right-0 border-b border-white/15">
        <div className="container h-[86px] flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 text-white">
            <span className="w-10 h-10 border border-[#c6a46a] flex items-center justify-center text-[#d8bc88] font-display text-xl">N</span>
            <span className="leading-tight"><strong className="block text-[13px] tracking-[.2em]">NEFZAOUA</strong><small className="block text-[9px] tracking-[.34em] text-[#d7bd8d] mt-1">DATES · TUNISIA</small></span>
          </a>
          <nav className="desktop-nav flex items-center gap-8">
            {t.nav.map((item: string, i: number) => <a key={item} className="text-[10px] tracking-[.12em] uppercase text-white/80 hover:text-[#d6b77f]" href={["#dates", "#story", "#quality", "#packaging"][i]}>{item}</a>)}
            <a href="#shop" className="header-cart-link" aria-label={`${shop.cart} (${cart.reduce((n,item)=>n+item.qty,0)})`}><span>{shop.cart}</span><b>{cart.reduce((n,item)=>n+item.qty,0)}</b></a><a href="#quote" className="header-quote-link">{t.quote}</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="flex gap-1 text-[10px] text-white/80">
              {(["tn","ar","fr","en"] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} className={`px-1.5 py-1 uppercase ${lang===l ? "text-[#e2c58d] border-b border-[#c6a46a]" : ""}`}>{l}</button>)}
            </div>
            <button className="mobile-menu text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {mobileOpen && <div className="bg-[#102d21] px-6 py-5 flex flex-col gap-5 md:hidden">{t.nav.map((item: string,i: number)=><a key={item} onClick={()=>setMobileOpen(false)} href={["#dates","#story","#quality","#packaging"][i]} className="text-white text-xs uppercase tracking-widest">{item}</a>)}<a href="#shop" onClick={()=>setMobileOpen(false)} className="text-white text-xs uppercase tracking-widest">{shop.cart} ({cart.reduce((n,item)=>n+item.qty,0)})</a><a href="#quote" onClick={()=>setMobileOpen(false)} className="text-[#d6b77f] text-xs uppercase">{t.quote}</a></div>}
      </header>

      <section className="hero">
        <div className="container hero-content">
          <div className="eyebrow">{t.eyebrow}</div>
          <h1>{t.titleA}<br/><em>{t.titleB}</em></h1>
          <p className="hero-copy">{t.intro}</p>
          <div className="flex flex-wrap gap-3 mt-9">
            <a href="#shop" className="btn btn-dark">{shop.shop}<ArrowRight size={15}/></a>
            <a href="#quote" className="btn btn-outline">{shop.wholesale}</a>
          </div>
          <div className="mt-16 flex items-center gap-3 text-[10px] tracking-[.16em] uppercase text-white/60"><span className="w-9 h-px bg-[#c6a46a]"/>{rtl ? "تمور تونسية · تجارة دولية" : "Tunisian dates · Global trade"}</div>
        </div>
        <div className="absolute bottom-7 right-8 text-white/60 hidden md:flex items-center gap-2 text-[9px] tracking-[.18em] uppercase"><ArrowDownRight size={14}/> Scroll to discover</div>
      </section>

      <section id="dates" className="section">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">{t.productsEyebrow}</div><h2>{t.productsTitle}</h2></div><p>{t.productsIntro}</p></div>
          <div className="product-grid">
            {products.map((p) => {
              const profile = productProfiles[p.key][lang];
              const labels = lang === "ar"
                ? { price: "سعر العلبة", ask: "يُحسب في سلة المشتريات", detail: "الملف الغذائي", per: "قيم مرجعية لكل 100 غ", calories: "السعرات", carbs: "الكربوهيدرات", fiber: "الألياف", sugars: "السكريات", protein: "البروتين", potassium: "البوتاسيوم", texture: "خصائص الصنف", benefits: "منافع غذائية", usage: "طرق الاستعمال", disclaimer: "قيم مرجعية تقريبية لتمر دقلة نور المجفف؛ تختلف حسب الصنف والدرجة والرطوبة والدفعة. ليست تحليلاً مخبرياً لهذا المنتج." }
                : lang === "fr"
                ? { price: "Prix du carton", ask: "Calculé dans votre panier", detail: "Fiche nutritionnelle", per: "Valeurs indicatives pour 100 g", calories: "Énergie", carbs: "Glucides", fiber: "Fibres", sugars: "Sucres", protein: "Protéines", potassium: "Potassium", texture: "Caractéristiques", benefits: "Atouts nutritionnels", usage: "Utilisation", disclaimer: "Valeurs indicatives de référence pour la Deglet Nour séchée. Elles varient selon la variété, le grade, l’humidité et le lot. Ce produit n’a pas fait l’objet d’une analyse de laboratoire." }
                : { price: "Carton price", ask: "Calculated in your basket", detail: "Nutrition profile", per: "Indicative values per 100 g", calories: "Energy", carbs: "Carbohydrates", fiber: "Dietary fibre", sugars: "Sugars", protein: "Protein", potassium: "Potassium", texture: "Characteristics", benefits: "Nutritional highlights", usage: "How to enjoy", disclaimer: "Indicative reference values for dried Deglet Nour dates. Values vary by variety, grade, moisture and batch. These are not laboratory results for this product." };
              return <article className="product-card" key={p.key}>
                <div className="product-image"><img src={p.image} alt={p.alt} loading="lazy"/><span className="absolute top-4 left-4 bg-[#f3ebdd] text-[#244532] text-[9px] tracking-widest uppercase px-3 py-2">{t.varieties[p.key][2]}</span></div>
                <div className="product-info">
                  <h3>{t.varieties[p.key][0]}</h3><p>{t.varieties[p.key][1]}</p>
                  <div className="product-price-row"><span>{labels.price}</span><strong>{labels.ask}</strong></div>
                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-3 items-end">
                    <div className="field"><label>{shop.size}</label><select aria-label={shop.size + " " + t.varieties[p.key][0]} value={packSizes[p.key] || 5} onChange={e=>setPackSizes(current=>({...current,[p.key]:Number(e.target.value)}))}>{[5,10,15,20].map(v=><option key={v} value={v}>{v} kg</option>)}</select></div>
                    <button type="button" className="btn btn-dark !px-4 !py-[13px] !text-[9px]" onClick={()=>addToCart(p.key)}>{shop.add}</button>
                  </div>
                  <div className="product-meta"><span>{rtl ? "علب مختارة بعناية" : lang==="fr" ? "Conditionnement soigné" : "Carefully packed cartons"}</span><span>5–20 KG</span></div>
                  <button className="product-details-toggle" type="button" aria-expanded={expandedProduct===p.key} onClick={()=>setExpandedProduct(expandedProduct===p.key ? null : p.key)}>{expandedProduct===p.key ? (rtl ? "إخفاء التفاصيل −" : lang==="fr" ? "Masquer −" : "Hide details −") : (rtl ? "اكتشف الصنف +" : lang==="fr" ? "Découvrir +" : "Discover this date +")}</button>
                </div>
                {expandedProduct===p.key && <div className="product-profile">
                  <div className="eyebrow">{labels.detail}</div>
                  <p className="profile-text"><strong>{labels.texture}:</strong> {profile.texture}</p>
                  <h4>{labels.per}</h4>
                  <div className="nutrition-grid">
                    <span>{labels.calories}<b>282 kcal</b></span><span>{labels.carbs}<b>75.0 g</b></span>
                    <span>{labels.fiber}<b>8.0 g</b></span><span>{labels.sugars}<b>63.4 g</b></span>
                    <span>{labels.protein}<b>2.45 g</b></span><span>{labels.potassium}<b>656 mg</b></span>
                  </div>
                  <p className="profile-heading">{labels.benefits}</p>
                  <ul>{profile.benefits.map((item: string,i: number)=><li key={i}>{item}</li>)}</ul>
                  <p className="profile-text"><strong>{labels.usage}:</strong> {profile.usage}</p>
                  <p className="nutrition-note">{labels.disclaimer}</p>
                  <a className="image-credit" href={p.sourceUrl} target="_blank" rel="noreferrer">{p.source}</a>
                </div>}
              </article>;
            })}
          </div>        </div>
      </section>

      <section id="shop" className="section bg-[#fbf9f4]">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">{shop.shop}</div><h2>{shop.cart}</h2></div><p>{shop.shopIntro}</p></div>
          <div className="cart-panel">
            {cart.length === 0 ? <p className="cart-empty">{shop.empty}</p> : <div className="cart-lines">{cart.map((item,index)=><div className="cart-line" key={item.productKey + "-" + item.size}><div><strong>{t.varieties[item.productKey][0]}</strong><span>{item.size} kg · {shop.weight}</span></div><div className="cart-controls"><button type="button" aria-label="Decrease quantity" onClick={()=>updateCartQty(index,-1)}>−</button><b>{item.qty}</b><button type="button" aria-label="Increase quantity" onClick={()=>updateCartQty(index,1)}>+</button><button type="button" className="cart-remove" onClick={()=>setCart(current=>current.filter((_,i)=>i!==index))}>{shop.remove}</button></div></div>)}</div>}
            <div className={`cart-summary ${cart.length === 0 ? "cart-summary-empty" : ""}`}>
              {cart.length > 0 && <><div><span>{shop.weight}</span><strong>{totalWeight} kg</strong></div>
              <div><span>{shop.rate}</span><strong>{pricePerKg} {currency}</strong></div>
              <div><span>{shop.reference}</span><del>{referenceTotal.toFixed(1)} {currency}</del></div>
              <div><span>{shop.discount}</span><strong>{discountPercent}%</strong></div>
              <div className="cart-grand-total"><span>{shop.subtotal}</span><strong>{orderTotal.toFixed(1)} {currency}</strong></div></>}
            </div>
            <div className="field mt-5"><label>{shop.packaging}</label><select value={packaging} onChange={e=>setPackaging(e.target.value)}><option value="standard">{shop.standard}</option><option value="shrink">{shop.shrink}</option><option value="secure">{shop.secure}</option></select><p className="form-note">{shop.packagingNote}</p></div>
            <p className="form-note mt-4">{shop.tier}</p>
            <button type="button" className="btn btn-dark mt-5 w-full" onClick={copyCartRequest} disabled={cart.length===0}>{shop.send}<ArrowRight size={15}/></button>
            {cartNotice && <p role="status" className="mt-4 text-sm text-[#245b43] whitespace-pre-wrap">{cartNotice}</p>}
          </div>
          <div className="wholesale-cta"><span>{shop.wholesale}</span><a href="#quote" className="btn btn-dark">{t.quote}<ArrowRight size={15}/></a></div>
        </div>
      </section>

      <section id="discover" className="section bg-[#123d2d] text-white">
        <div className="container">
          <div className="eyebrow text-[#d7bd8d]">{(lang === "ar" || lang === "tn") ? "اكتشف المنطقة" : lang === "fr" ? "À découvrir" : "Discover the region"}</div>
          <h2 className="font-display text-[clamp(36px,4vw,54px)] mt-4 max-w-3xl">{(lang === "ar" || lang === "tn") ? "من واحات نفزاوة، حكاية أرض وتمر." : lang === "fr" ? "Nefzaoua, une terre d’oasis et de dattes." : "Nefzaoua, a land of oases and dates."}</h2>
          <p className="max-w-2xl text-white/75 leading-8 mt-4">{(lang === "ar" || lang === "tn") ? "تعرف على واحات قبلي والنخيل ومشاهد الجنوب التونسي التي تمنح تمورنا أصلها وهويتها." : lang === "fr" ? "Découvrez les palmeraies de Kébili et les paysages du sud tunisien qui donnent à nos dattes leur origine et leur identité." : "Explore the palm groves of Kebili and the landscapes of southern Tunisia that give our dates their origin and identity."}</p>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            <figure className="min-w-0">
              <img className="w-full aspect-[4/3] object-cover" src="https://commons.wikimedia.org/wiki/Special:FilePath/Zones%20humides%20oasiennes%20de%20K%C3%A9bili%2001.jpg" alt="Kebili oasis landscape in the Nefzaoua region" loading="lazy"/>
              <figcaption className="mt-3 text-sm text-[#e4d3b3]">{(lang === "ar" || lang === "tn") ? "واحات قبلي" : lang === "fr" ? "Les oasis de Kébili" : "The oases of Kebili"}</figcaption>
            </figure>
            <figure className="min-w-0">
              <img className="w-full aspect-[4/3] object-cover" src="https://commons.wikimedia.org/wiki/Special:FilePath/Zones%20humides%20oasiennes%20de%20K%C3%A9bili%20sites%20Ramsar%20%283%29.jpg" alt="Wetland and palm grove near Zaafrane, Kebili" loading="lazy"/>
              <figcaption className="mt-3 text-sm text-[#e4d3b3]">{(lang === "ar" || lang === "tn") ? "المياه والنخيل في الواحة" : lang === "fr" ? "Eau et palmeraies" : "Water and palm groves"}</figcaption>
            </figure>
            <figure className="min-w-0">
              <img className="w-full aspect-[4/3] object-cover" src="https://commons.wikimedia.org/wiki/Special:FilePath/Palm%20oasis%20in%20southern%20tunisia.jpg" alt="Palm oasis in southern Tunisia" loading="lazy"/>
              <figcaption className="mt-3 text-sm text-[#e4d3b3]">{(lang === "ar" || lang === "tn") ? "النخيل والصحراء التونسية" : lang === "fr" ? "Palmiers et désert tunisien" : "Palms and the Tunisian desert"}</figcaption>
            </figure>
          </div>
          <p className="text-[11px] text-white/55 mt-6">{(lang === "ar" || lang === "tn") ? "مصادر الصور: Wikimedia Commons — صور واحات قبلي والجنوب التونسي." : "Image sources: Wikimedia Commons — Kebili oasis and southern Tunisia photographs."} <a className="underline underline-offset-4" href="https://commons.wikimedia.org/wiki/Category:Oasis_wetlands_of_Kebili" target="_blank" rel="noreferrer">Image collection & credits</a></p>
        </div>
      </section>

      <RegionalMap lang={lang} />

      <section id="story" className="section bg-[#f1eadf]">
        <div className="container story-grid">
          <div className="story-image"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Zones%20humides%20oasiennes%20de%20K%C3%A9bili%20sites%20Ramsar%20%281%29.jpg" alt="Oasis wetlands and date palm groves of Kebili, Nefzaoua" loading="lazy"/></div>
          <div className="story-copy"><div className="eyebrow">{t.storyEyebrow}</div><h2>{t.storyTitle}</h2><p>{t.storyText}</p><div className="stat-row">{t.stats.map(([n,l]: [string, string])=><div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>)}</div></div>
        </div>
      </section>

      <section id="quality" className="quality-band">
        <div className="container">
          <div className="eyebrow">{t.qualityEyebrow}</div><h2 className="font-display text-[clamp(38px,4vw,54px)] mt-4">{t.qualityTitle}</h2>
          <div className="quality-grid">{t.quality.map(([n,h,p]: [string, string, string])=><div className="quality-item" key={n}><div className="number">{n}</div><h3>{h}</h3><p>{p}</p></div>)}</div>
        </div>
      </section>

      <section id="packaging" className="packaging">
        <div className="packaging-visual"><div className="pack-box"><small>NEFZAOUA</small><strong>DATES<br/>FROM TUNISIA</strong><span>SELECTED · PACKED · SHARED</span></div></div>
        <div className="pack-copy"><div className="eyebrow">{t.packEyebrow}</div><h2>{t.packTitle}</h2><p>{t.packText}</p><div className="pack-sizes"><span>5 KG</span><span>10 KG</span><span>15 KG</span><span>20 KG</span></div><a href="#quote" className="btn btn-dark">{t.quote}<ArrowRight size={15}/></a></div>
      </section>

      <section id="quote" className="section quote-section">
        <div className="container quote-layout">
          <div className="quote-intro"><div className="eyebrow">{t.quoteEyebrow}</div><h2>{t.quoteTitle}</h2><p>{t.quoteText}</p><div className="mt-9 flex items-start gap-3 text-[#31533d]"><Globe2 size={19}/><span className="text-xs leading-6">{rtl ? "أسواق متعددة · كميات مرنة · طلبات مخصصة" : lang==="fr" ? "Marchés internationaux · Volumes flexibles · Offres sur mesure" : "International markets · Flexible volumes · Tailored offers"}</span></div></div>
          <form className="quote-form" onSubmit={prepareQuote}>
            <div className="form-grid">
              <div className="field"><label>{t.name}</label><input required value={name} onChange={e=>setName(e.target.value)} placeholder=""/></div>
              <div className="field"><label>{t.company}</label><input required value={company} onChange={e=>setCompany(e.target.value)}/></div>
              <div className="field"><label>{t.email}</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
              <div className="field"><label>{t.country}</label><input required value={country} onChange={e=>setCountry(e.target.value)} placeholder={t.selectCountry}/></div>
              <div className="field"><label>{t.variety}</label><select required value={variety} onChange={e=>setVariety(e.target.value)}><option value="">{t.chooseVariety}</option><option>Deglet Nour</option><option>Allig</option><option>Kenta</option><option>Mixed selection</option></select></div>
              <div className="field"><label>{t.size}</label><select value={size} onChange={e=>{const nextSize=e.target.value;setSize(nextSize);setCartons(current=>Math.max(current,Math.ceil(200/Number(nextSize))));}}>{["5","10","15","20"].map(v=><option key={v} value={v}>{v} KG</option>)}</select></div>
              <div className="field full"><label>{t.cartons}</label><input type="number" min={minimumCartons} max="100000" value={Math.max(minimumCartons,cartons)} onChange={e=>setCartons(Math.max(minimumCartons,Number(e.target.value)||minimumCartons))}/></div>
              <div className="field full"><label>{t.notes}</label><textarea rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder={t.notesPlaceholder}/></div>
            </div>
            <div className="quote-total"><span className="text-[10px] uppercase tracking-widest">{t.totalWeight}</span><strong>{weight.toLocaleString()} KG</strong></div>
            <button className="btn btn-dark w-full" type="submit">{(lang === "ar" || lang === "tn") ? "نسخ طلب عرض السعر" : lang === "fr" ? "Copier la demande de devis" : "Copy quote request"}<ArrowRight size={15}/></button>
            <p className="form-note">{t.quoteHint}</p>
            {notice && <div role="status" className="mt-4 p-4 bg-[#edf3ed] text-[#234a32] text-xs leading-6 whitespace-pre-wrap">{notice}</div>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div><a href="#" className="inline-flex items-center gap-3"><span className="w-10 h-10 border border-[#c6a46a] flex items-center justify-center text-[#d8bc88] font-display text-xl">N</span><span><strong className="block text-[13px] tracking-[.2em]">NEFZAOUA</strong><small className="block text-[9px] tracking-[.34em] text-[#d7bd8d] mt-1">DATES · TUNISIA</small></span></a><p className="mt-5">{t.footerText}</p></div>
            <div><h4>{t.quickLinks}</h4><a href="#dates">{t.nav[0]}</a><a href="#story">{t.nav[1]}</a><a href="#quality">{t.nav[2]}</a><a href="#packaging">{t.nav[3]}</a></div>
            <div><h4>{t.contact}</h4><a href="#quote">{t.quote}</a><span>Wholesale · Export</span><span>Tunisia</span></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} NEFZAOUA DATES. {t.rights}</span><span>THE TASTE OF TUNISIA.</span></div>
        </div>
      </footer>
    </main>
  );
}
