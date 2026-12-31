// كل محتوى الموقع والبوت هنا. كل نص مكتوب [عربي, English]
export const whatsapp = "201556639413";

export const ui = {
  dir: ["rtl", "ltr"],
  lang: ["English", "عربي"],
  navVilla: ["الفيلا", "Villa"],
  navLocks: ["الكوالين", "Smart locks"],
  hero: ["حُط البصمة وادخل بيتك الجديد", "Touch to enter your new home"],
  press: ["دوس مطوّل على البصمة", "Press and hold the fingerprint"],
  sim: ["تجربة توضيحية، الموقع مش بيقرا بصمتك", "A demo only: your fingerprint is not read"],
  opened: ["أهلاً بيك في بيتك", "Welcome home"],
  skip: ["عدّي التجربة", "Skip"],
  villaTitle: ["صمّم فيلتك الذكية", "Design your smart villa"],
  villaHint: ["دوس على أي أوضة وشوف ممكن تركّب فيها إيه", "Tap a room to see what you can install"],
  ask: ["اسأل عن التوفر", "Ask about availability"],
  locksTitle: ["الكوالين الذكية", "Smart locks"],
  add: ["أضف للطلب", "Add to request"],
  warranty: ["ضمان", "Warranty"],
  order: ["ابعت طلبي على الواتساب", "Send my request on WhatsApp"],
  empty: ["اختار حاجة واحدة على الأقل", "Pick at least one item"],
  selected: ["في طلبك", "In your request"],
  area: ["إنت في أنهي منطقة؟", "Which area are you in?"],
  real: ["كالون Lezn متركّب على باب خشب", "A Lezn lock installed on a wooden door"],
  chat: ["اسألنا", "Ask us"],
  hello: ["أهلاً بيك، تحب تعرف إيه؟", "Hi, how can I help?"],
  type: ["اكتب سؤالك", "Type your question"],
  send: ["ابعت", "Send"],
  error: ["حصلت مشكلة، كلّمنا واتساب", "Something went wrong, message us on WhatsApp"],
  order_intro: ["السلام عليكم، مهتم بـ:", "Hello, I am interested in:"],
};

// confirm: true = اقتراح لازم تأكد إنك بتوفره. امسح أي سطر مش بتبيعه.
export const systems = {
  lock: { icon: "🔐", name: ["كالون ذكي", "Smart lock"], desc: ["افتح بابك بالبصمة.", "Open your door with a fingerprint."] },
  intercom: { icon: "📞", name: ["انتركم", "Intercom"], desc: ["شوف وكلّم اللي على الباب.", "See and talk to whoever is at the door."] },
  camera: { icon: "📷", name: ["كاميرات مراقبة", "Security cameras"], desc: ["تابع بيتك ومكانك.", "Keep an eye on your place."] },
  switch: { icon: "💡", name: ["سويتشات ذكية", "Smart switches"], desc: ["اتحكم في النور بالموبايل أو بصوتك.", "Control lights by phone or voice."] },
  gas: { icon: "🔥", name: ["حساس غاز ومحبس", "Gas sensor and valve"], desc: ["يلقط التسريب ويقفل المحبس.", "Detects a leak and shuts the valve."] },
  leak: { icon: "💧", name: ["حساس تسريب مياه", "Water leak sensor"], desc: ["ينبهك لو فيه مياه على الأرض.", "Alerts you to water on the floor."], confirm: true },
  smoke: { icon: "🚨", name: ["حساس دخان", "Smoke detector"], desc: ["إنذار بدري من الحريق.", "Early fire warning."], confirm: true },
  curtain: { icon: "🪟", name: ["ستاير كهربا", "Motorized curtains"], desc: ["تفتح وتقفل بمواعيد.", "Open and close on a schedule."], confirm: true },
  motion: { icon: "🚶", name: ["حساس حركة", "Motion sensor"], desc: ["ينوّر النور لوحده.", "Turns lights on automatically."], confirm: true },
  ac: { icon: "❄️", name: ["تحكم في التكييف", "AC control"], desc: ["شغّل التكييف قبل ما توصل.", "Start the AC before you arrive."], confirm: true },
  plug: { icon: "🔌", name: ["فيشة ذكية", "Smart plug"], desc: ["اقفل الأجهزة من الموبايل.", "Switch appliances off from your phone."], confirm: true },
};

export const rooms = [
  { id: "master", name: ["أوضة النوم الرئيسية", "Master bedroom"], icon: "🛏️", use: ["switch", "curtain", "ac"] },
  { id: "kids", name: ["أوضة الأطفال", "Kids room"], icon: "🧸", use: ["camera", "switch", "smoke"] },
  { id: "bath", name: ["الحمام", "Bathroom"], icon: "🛁", use: ["leak", "motion", "switch"] },
  { id: "living", name: ["الليفنج", "Living room"], icon: "🛋️", use: ["switch", "curtain", "ac", "camera"] },
  { id: "kitchen", name: ["المطبخ", "Kitchen"], icon: "🍳", use: ["gas", "smoke", "leak", "plug"] },
  { id: "entrance", name: ["المدخل", "Entrance"], icon: "🚪", use: ["lock", "intercom", "motion"] },
  { id: "garden", name: ["الجنينة والجراج", "Garden and garage"], icon: "🌳", use: ["camera", "motion", "plug"] },
];

const basics = [["بصمة صباع", "Fingerprint"], ["باسورد", "Password"], ["كارت", "Card"], ["موبايل (تطبيق Tuya)", "Phone (Tuya app)"], ["مفتاح طوارئ", "Emergency key"]];
const typeC = ["مدخل Type-C للطوارئ", "Emergency Type-C port"];
const screen = [["كاميرا", "Camera"], ["شاشة داخلية", "Indoor screen"]];
const doors = ["يركب على الأبواب الخشب والمصفحة", "Fits wooden and armored doors"];
const cairo = ["تركيب مجاني داخل القاهرة فقط", "Free installation inside Cairo only"];

export const locks = [
  { id: "k1", name: "Lezn K1", img: "k1.jpg", years: 6, features: [...basics, typeC], notes: [["بدون كاميرا", "No camera"], ["يعمل بـ 4 حجارة قلم", "Runs on 4 AA batteries"], doors, cairo] },
  { id: "i7basic", name: "Lezn i7 Basic", img: "i7basic.jpg", years: 6, features: [...basics, typeC], notes: [["بدون كاميرا", "No camera"], ["بطارية تتشحن، من 6 لـ 10 شهور حسب الاستعمال", "Rechargeable battery, 6 to 10 months depending on use"], doors, cairo] },
  { id: "i7cat", name: "Lezn i7 Cat Eye", img: "i7cat.jpg", years: 6, features: [...screen, ...basics, typeC], notes: [["البطارية من 7 لـ 10 شهور حسب الاستعمال", "Battery lasts 7 to 10 months depending on use"], doors] },
  { id: "i13", name: "Lezn i13 Active Video", img: "i13.jpg", years: 6, features: [...screen, ...basics], notes: [["بطارية تتشحن", "Rechargeable battery"]] },
  { id: "i19", name: "Levana i19 Face ID AI", img: "i19.jpg", years: 7, features: [["بصمة وجه", "Face ID"], ["بصمة كف", "Palm"], ...screen, ...basics], notes: [["بطارية تتشحن", "Rechargeable battery"]] },
];
