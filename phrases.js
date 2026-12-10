/* Point to Talk — languages and phrases.
   Every phrase is one line with the 12 languages in this fixed order:
   en, es, zh, hi, ar, fr, pt, ru, bn, ur, sw, uk
   Phrases are short, literal and avoid gendered forms where the language allows.
   Translations should be reviewed by native speakers before real-world reliance. */
"use strict";

/* Donation page. Leave empty to hide the button; set an https address to show it in the about panel. */
const DONATE_URL = "";

const LANGS = [
  { code: "en", name: "English",    tag: "en-US", dir: "ltr" },
  { code: "es", name: "Español",    tag: "es-ES", dir: "ltr" },
  { code: "zh", name: "中文",        tag: "zh-CN", dir: "ltr" },
  { code: "hi", name: "हिन्दी",       tag: "hi-IN", dir: "ltr" },
  { code: "ar", name: "العربية",    tag: "ar-SA", dir: "rtl" },
  { code: "fr", name: "Français",   tag: "fr-FR", dir: "ltr" },
  { code: "pt", name: "Português",  tag: "pt-BR", dir: "ltr" },
  { code: "ru", name: "Русский",    tag: "ru-RU", dir: "ltr" },
  { code: "bn", name: "বাংলা",       tag: "bn-BD", dir: "ltr" },
  { code: "ur", name: "اردو",       tag: "ur-PK", dir: "rtl" },
  { code: "sw", name: "Kiswahili",  tag: "sw-KE", dir: "ltr" },
  { code: "uk", name: "Українська", tag: "uk-UA", dir: "ltr" }
];

/* Picture tiles */
const T = {
  // urgent
  help:      ["Help!", "¡Ayuda!", "救命！", "मदद!", "النجدة!", "Au secours !", "Socorro!", "Помогите!", "সাহায্য করুন!", "مدد!", "Msaada!", "Допоможіть!"],
  pain:      ["I am in pain", "Tengo dolor", "我很痛", "मुझे दर्द है", "أشعر بألم", "J'ai mal", "Estou com dor", "Мне больно", "আমার ব্যথা করছে", "مجھے درد ہے", "Nina maumivu", "Мені боляче"],
  doctor:    ["Doctor", "Médico", "医生", "डॉक्टर", "طبيب", "Médecin", "Médico", "Врач", "ডাক্তার", "ڈاکٹر", "Daktari", "Лікар"],
  hospital:  ["Hospital", "Hospital", "医院", "अस्पताल", "مستشفى", "Hôpital", "Hospital", "Больница", "হাসপাতাল", "ہسپتال", "Hospitali", "Лікарня"],
  ambulance: ["Call an ambulance", "Llame a una ambulancia", "请叫救护车", "एम्बुलेंस बुलाइए", "اطلبوا سيارة إسعاف", "Appelez une ambulance", "Chame uma ambulância", "Вызовите скорую помощь", "অ্যাম্বুলেন্স ডাকুন", "ایمبولینس بلائیں", "Ita ambulansi", "Викличте швидку допомогу"],
  police:    ["Police", "Policía", "警察", "पुलिस", "شرطة", "Police", "Polícia", "Полиция", "পুলিশ", "پولیس", "Polisi", "Поліція"],
  lost:      ["I am lost", "Me he perdido", "我迷路了", "मुझे रास्ता नहीं पता", "ضللت الطريق", "Je me suis perdu", "Eu me perdi", "Я не знаю, где я", "আমি হারিয়ে গেছি", "مجھے راستہ نہیں معلوم", "Nimepotea", "Я не знаю, де я"],
  danger:    ["Danger", "Peligro", "危险", "खतरा", "خطر", "Danger", "Perigo", "Опасность", "বিপদ", "خطرہ", "Hatari", "Небезпека"],
  fire:      ["Fire", "Incendio", "火灾", "आग", "حريق", "Incendie", "Incêndio", "Пожар", "আগুন", "آگ", "Moto", "Пожежа"],

  // health
  hurts:     ["It hurts here", "Me duele aquí", "这里痛", "यहाँ दर्द है", "يؤلمني هنا", "J'ai mal ici", "Dói aqui", "Болит здесь", "এখানে ব্যথা", "یہاں درد ہے", "Inauma hapa", "Болить тут"],
  medicine:  ["Medicine", "Medicamento", "药", "दवा", "دواء", "Médicament", "Medicamento", "Лекарство", "ওষুধ", "دوا", "Dawa", "Ліки"],
  allergy:   ["I have an allergy", "Tengo alergia", "我过敏", "मुझे एलर्जी है", "عندي حساسية", "J'ai une allergie", "Tenho alergia", "У меня аллергия", "আমার অ্যালার্জি আছে", "مجھے الرجی ہے", "Nina mzio", "У мене алергія"],
  fever:     ["Fever", "Fiebre", "发烧", "बुखार", "حمّى", "Fièvre", "Febre", "Высокая температура", "জ্বর", "بخار", "Homa", "Висока температура"],
  sick:      ["I feel sick", "Me siento mal", "我不舒服", "मेरी तबीयत खराब है", "لست بخير", "Je me sens mal", "Não me sinto bem", "Мне плохо", "আমার শরীর খারাপ", "میری طبیعت خراب ہے", "Ninajisikia vibaya", "Мені погано"],
  breathe:   ["I cannot breathe", "No puedo respirar", "我无法呼吸", "साँस लेने में तकलीफ़ है", "لا أستطيع التنفس", "Je n'arrive pas à respirer", "Não consigo respirar", "Я не могу дышать", "আমি শ্বাস নিতে পারছি না", "سانس لینے میں تکلیف ہے", "Siwezi kupumua", "Я не можу дихати"],
  bleeding:  ["Bleeding", "Sangrado", "出血", "खून बह रहा है", "نزيف", "Saignement", "Sangramento", "Кровотечение", "রক্তপাত", "خون بہہ رہا ہے", "Kutoka damu", "Кровотеча"],
  pregnant:  ["Pregnant", "Embarazada", "怀孕", "गर्भवती", "حامل", "Enceinte", "Grávida", "Беременна", "গর্ভবতী", "حاملہ", "Mjamzito", "Вагітна"],
  diabetes:  ["Diabetes", "Diabetes", "糖尿病", "डायबिटीज़", "السكري", "Diabète", "Diabetes", "Диабет", "ডায়াবেটিস", "ذیابیطس", "Kisukari", "Діабет"],

  // basics
  water:     ["Water", "Agua", "水", "पानी", "ماء", "Eau", "Água", "Вода", "পানি", "پانی", "Maji", "Вода"],
  food:      ["Food", "Comida", "食物", "खाना", "طعام", "Nourriture", "Comida", "Еда", "খাবার", "کھانا", "Chakula", "Їжа"],
  toilet:    ["Toilet", "Baño", "厕所", "शौचालय", "دورة المياه", "Toilettes", "Banheiro", "Туалет", "টয়লেট", "ٹوائلٹ", "Choo", "Туалет"],
  sleep:     ["Sleep", "Dormir", "睡觉", "सोना", "النوم", "Dormir", "Dormir", "Спать", "ঘুম", "سونا", "Kulala", "Спати"],
  cold:      ["I am cold", "Tengo frío", "我很冷", "मुझे ठंड लग रही है", "أشعر بالبرد", "J'ai froid", "Estou com frio", "Мне холодно", "আমার ঠান্ডা লাগছে", "مجھے سردی لگ رہی ہے", "Nahisi baridi", "Мені холодно"],
  hot:       ["I am hot", "Tengo calor", "我很热", "मुझे गर्मी लग रही है", "أشعر بالحر", "J'ai chaud", "Estou com calor", "Мне жарко", "আমার গরম লাগছে", "مجھے گرمی لگ رہی ہے", "Nahisi joto", "Мені жарко"],
  shower:    ["Shower", "Ducha", "淋浴", "नहाना", "استحمام", "Douche", "Banho", "Душ", "গোসল", "نہانا", "Kuoga", "Душ"],
  clothes:   ["Clothes", "Ropa", "衣服", "कपड़े", "ملابس", "Vêtements", "Roupa", "Одежда", "কাপড়", "کپڑے", "Nguo", "Одяг"],
  money:     ["Money", "Dinero", "钱", "पैसा", "نقود", "Argent", "Dinheiro", "Деньги", "টাকা", "پیسے", "Pesa", "Гроші"],
  home:      ["Home", "Casa", "家", "घर", "البيت", "Maison", "Casa", "Дом", "বাড়ি", "گھر", "Nyumbani", "Дім"],

  // getting around
  where:     ["Where?", "¿Dónde?", "哪里？", "कहाँ?", "أين؟", "Où ?", "Onde?", "Где?", "কোথায়?", "کہاں؟", "Wapi?", "Де?"],
  bus:       ["Bus", "Autobús", "公共汽车", "बस", "حافلة", "Bus", "Ônibus", "Автобус", "বাস", "بس", "Basi", "Автобус"],
  train:     ["Train", "Tren", "火车", "ट्रेन", "قطار", "Train", "Trem", "Поезд", "ট্রেন", "ٹرین", "Treni", "Потяг"],
  taxi:      ["Taxi", "Taxi", "出租车", "टैक्सी", "تاكسي", "Taxi", "Táxi", "Такси", "ট্যাক্সি", "ٹیکسی", "Teksi", "Таксі"],
  ticket:    ["Ticket", "Boleto", "票", "टिकट", "تذكرة", "Billet", "Bilhete", "Билет", "টিকিট", "ٹکٹ", "Tiketi", "Квиток"],
  address:   ["Address", "Dirección", "地址", "पता", "عنوان", "Adresse", "Endereço", "Адрес", "ঠিকানা", "پتہ", "Anwani", "Адреса"],
  phone:     ["Phone", "Teléfono", "电话", "फ़ोन", "هاتف", "Téléphone", "Telefone", "Телефон", "ফোন", "فون", "Simu", "Телефон"],
  charge:    ["Charge my phone", "Cargar mi teléfono", "给手机充电", "फ़ोन चार्ज करना", "شحن الهاتف", "Charger mon téléphone", "Carregar o telefone", "Зарядить телефон", "ফোন চার্জ করা", "فون چارج کرنا", "Kuchaji simu", "Зарядити телефон"],
  internet:  ["Internet", "Internet", "互联网", "इंटरनेट", "إنترنت", "Internet", "Internet", "Интернет", "ইন্টারনেট", "انٹرنیٹ", "Intaneti", "Інтернет"],
  passport:  ["Passport", "Pasaporte", "护照", "पासपोर्ट", "جواز سفر", "Passeport", "Passaporte", "Паспорт", "পাসপোর্ট", "پاسپورٹ", "Pasipoti", "Паспорт"],

  // people and feelings
  yes:       ["Yes", "Sí", "是", "हाँ", "نعم", "Oui", "Sim", "Да", "হ্যাঁ", "جی ہاں", "Ndiyo", "Так"],
  no:        ["No", "No", "不", "नहीं", "لا", "Non", "Não", "Нет", "না", "نہیں", "Hapana", "Ні"],
  please:    ["Please", "Por favor", "请", "कृपया", "من فضلك", "S'il vous plaît", "Por favor", "Пожалуйста", "দয়া করে", "براہ کرم", "Tafadhali", "Будь ласка"],
  thanks:    ["Thank you", "Gracias", "谢谢", "धन्यवाद", "شكراً", "Merci", "Obrigado", "Спасибо", "ধন্যবাদ", "شکریہ", "Asante", "Дякую"],
  hello:     ["Hello", "Hola", "你好", "नमस्ते", "مرحباً", "Bonjour", "Olá", "Здравствуйте", "হ্যালো", "السلام علیکم", "Hujambo", "Добрий день"],
  sorry:     ["Sorry", "Perdón", "对不起", "माफ़ कीजिए", "المعذرة", "Pardon", "Desculpe", "Извините", "দুঃখিত", "معاف کیجیے", "Samahani", "Вибачте"],
  family:    ["Family", "Familia", "家人", "परिवार", "عائلة", "Famille", "Família", "Семья", "পরিবার", "خاندان", "Familia", "Сім'я"],
  child:     ["Child", "Niño", "孩子", "बच्चा", "طفل", "Enfant", "Criança", "Ребёнок", "শিশু", "بچہ", "Mtoto", "Дитина"],
  interpreter: ["Interpreter", "Intérprete", "翻译", "दुभाषिया", "مترجم", "Interprète", "Intérprete", "Переводчик", "দোভাষী", "مترجم", "Mkalimani", "Перекладач"],
  afraid:    ["I am afraid", "Tengo miedo", "我害怕", "मुझे डर लग रहा है", "أشعر بالخوف", "J'ai peur", "Tenho medo", "Мне страшно", "আমার ভয় করছে", "مجھے ڈر لگ رہا ہے", "Ninaogopa", "Мені страшно"],
  sad:       ["I am sad", "Estoy triste", "我很难过", "मैं दुखी हूँ", "أشعر بالحزن", "Je suis triste", "Estou triste", "Мне грустно", "আমার মন খারাপ", "میں اداس ہوں", "Nina huzuni", "Мені сумно"],
  fine:      ["I am fine", "Estoy bien", "我很好", "मैं ठीक हूँ", "أنا بخير", "Je vais bien", "Estou bem", "Я в порядке", "আমি ভালো আছি", "میں ٹھیک ہوں", "Niko salama", "Зі мною все гаразд"],
  nounderstand: ["I do not understand", "No entiendo", "我不明白", "मुझे समझ नहीं आया", "لا أفهم", "Je ne comprends pas", "Não entendo", "Я не понимаю", "আমি বুঝতে পারছি না", "مجھے سمجھ نہیں آیا", "Sielewi", "Я не розумію"],
  slowly:    ["Speak slowly, please", "Hable despacio, por favor", "请说慢一点", "कृपया धीरे बोलिए", "ببطء من فضلك", "Parlez lentement, s'il vous plaît", "Fale devagar, por favor", "Говорите медленнее, пожалуйста", "দয়া করে ধীরে বলুন", "براہ کرم آہستہ بولیں", "Sema polepole, tafadhali", "Говоріть повільніше, будь ласка"],
  wait:      ["Wait, please", "Espere, por favor", "请等一下", "कृपया रुकिए", "لحظة من فضلك", "Attendez, s'il vous plaît", "Espere, por favor", "Подождите, пожалуйста", "একটু অপেক্ষা করুন", "براہ کرم انتظار کریں", "Subiri, tafadhali", "Зачекайте, будь ласка"],

  // words for building a message
  need:      ["I need", "Necesito", "我需要", "मुझे चाहिए", "أحتاج", "Il me faut", "Preciso de", "Мне нужно", "আমার দরকার", "مجھے چاہیے", "Ninahitaji", "Мені потрібно"],
  have:      ["I have", "Tengo", "我有", "मेरे पास है", "عندي", "J'ai", "Tenho", "У меня есть", "আমার আছে", "میرے پاس ہے", "Nina", "У мене є"],
  nothave:   ["I do not have", "No tengo", "我没有", "मेरे पास नहीं है", "ليس عندي", "Je n'ai pas", "Não tenho", "У меня нет", "আমার নেই", "میرے پاس نہیں ہے", "Sina", "У мене немає"],
  when:      ["When?", "¿Cuándo?", "什么时候？", "कब?", "متى؟", "Quand ?", "Quando?", "Когда?", "কখন?", "کب؟", "Lini?", "Коли?"],
  howmuch:   ["How much?", "¿Cuánto cuesta?", "多少钱？", "कितना?", "بكم؟", "Combien ?", "Quanto custa?", "Сколько стоит?", "কত?", "کتنا؟", "Bei gani?", "Скільки коштує?"],
  little:    ["A little", "Un poco", "一点", "थोड़ा", "قليلاً", "Un peu", "Um pouco", "Немного", "একটু", "تھوڑا", "Kidogo", "Трохи"],
  lot:       ["A lot", "Mucho", "很多", "बहुत", "كثيراً", "Beaucoup", "Muito", "Много", "অনেক", "بہت", "Sana", "Багато"],
  now:       ["Now", "Ahora", "现在", "अभी", "الآن", "Maintenant", "Agora", "Сейчас", "এখন", "ابھی", "Sasa", "Зараз"],
  // added: health
  vomit:     ["Vomiting", "Vómitos", "呕吐", "उल्टी", "قيء", "Vomissements", "Vômito", "Рвота", "বমি", "قے", "Kutapika", "Блювання"],
  diarrhea:  ["Diarrhea", "Diarrea", "腹泻", "दस्त", "إسهال", "Diarrhée", "Diarreia", "Диарея", "ডায়রিয়া", "اسہال", "Kuhara", "Діарея"],
  cough:     ["Cough", "Tos", "咳嗽", "खाँसी", "سعال", "Toux", "Tosse", "Кашель", "কাশি", "کھانسی", "Kikohozi", "Кашель"],
  dizzy:     ["I feel dizzy", "Tengo mareos", "我头晕", "मुझे चक्कर आ रहा है", "أشعر بدوار", "J'ai des vertiges", "Estou com tontura", "У меня кружится голова", "আমার মাথা ঘুরছে", "مجھے چکر آ رہا ہے", "Nahisi kizunguzungu", "У мене паморочиться голова"],
  injury:    ["Injury", "Herida", "受伤", "चोट", "إصابة", "Blessure", "Ferimento", "Травма", "আঘাত", "چوٹ", "Jeraha", "Травма"],
  heart:     ["Heart", "Corazón", "心脏", "दिल", "القلب", "Cœur", "Coração", "Сердце", "হার্ট", "دل", "Moyo", "Серце"],
  pharmacy:  ["Pharmacy", "Farmacia", "药店", "दवा की दुकान", "صيدلية", "Pharmacie", "Farmácia", "Аптека", "ফার্মেসি", "فارمیسی", "Duka la dawa", "Аптека"],
  // added: basics
  baby:      ["Baby", "Bebé", "婴儿", "शिशु", "رضيع", "Bébé", "Bebê", "Младенец", "ছোট শিশু", "شیر خوار بچہ", "Mtoto mchanga", "Немовля"],
  milk:      ["Milk", "Leche", "牛奶", "दूध", "حليب", "Lait", "Leite", "Молоко", "দুধ", "دودھ", "Maziwa", "Молоко"],
  diaper:    ["Diapers", "Pañales", "尿布", "डायपर", "حفاضات", "Couches", "Fraldas", "Подгузники", "ডায়াপার", "ڈائپر", "Nepi", "Підгузки"],
  blanket:   ["Blanket", "Manta", "毯子", "कंबल", "بطانية", "Couverture", "Cobertor", "Одеяло", "কম্বল", "کمبل", "Blanketi", "Ковдра"],
  shelter:   ["A place to sleep", "Un lugar para dormir", "睡觉的地方", "सोने की जगह", "مكان للنوم", "Un endroit pour dormir", "Um lugar para dormir", "Место для ночлега", "ঘুমানোর জায়গা", "سونے کی جگہ", "Mahali pa kulala", "Місце для ночівлі"],
  // added: getting around
  airport:   ["Airport", "Aeropuerto", "机场", "हवाई अड्डा", "مطار", "Aéroport", "Aeroporto", "Аэропорт", "বিমানবন্দর", "ہوائی اڈہ", "Uwanja wa ndege", "Аеропорт"],
  hotel:     ["Hotel", "Hotel", "酒店", "होटल", "فندق", "Hôtel", "Hotel", "Гостиница", "হোটেল", "ہوٹل", "Hoteli", "Готель"],
  embassy:   ["Embassy", "Embajada", "大使馆", "दूतावास", "سفارة", "Ambassade", "Embaixada", "Посольство", "দূতাবাস", "سفارت خانہ", "Ubalozi", "Посольство"],
  // added: people and words
  mother:    ["Mother", "Madre", "母亲", "माँ", "الأم", "Mère", "Mãe", "Мать", "মা", "ماں", "Mama", "Мати"],
  father:    ["Father", "Padre", "父亲", "पिता", "الأب", "Père", "Pai", "Отец", "বাবা", "باپ", "Baba", "Батько"],
  what:      ["What?", "¿Qué?", "什么？", "क्या?", "ماذا؟", "Quoi ?", "O quê?", "Что?", "কী?", "کیا؟", "Nini?", "Що?"]
};

/* Body parts for the "where it hurts" map */
const BODY = {
  head:    ["Head", "Cabeza", "头", "सिर", "الرأس", "Tête", "Cabeça", "Голова", "মাথা", "سر", "Kichwa", "Голова"],
  eye:     ["Eye", "Ojo", "眼睛", "आँख", "العين", "Œil", "Olho", "Глаз", "চোখ", "آنکھ", "Jicho", "Око"],
  ear:     ["Ear", "Oído", "耳朵", "कान", "الأذن", "Oreille", "Ouvido", "Ухо", "কান", "کان", "Sikio", "Вухо"],
  tooth:   ["Tooth", "Diente", "牙齿", "दाँत", "السن", "Dent", "Dente", "Зуб", "দাঁত", "دانت", "Jino", "Зуб"],
  throat:  ["Throat", "Garganta", "喉咙", "गला", "الحلق", "Gorge", "Garganta", "Горло", "গলা", "گلا", "Koo", "Горло"],
  neck:    ["Neck", "Cuello", "脖子", "गर्दन", "الرقبة", "Cou", "Pescoço", "Шея", "ঘাড়", "گردن", "Shingo", "Шия"],
  chest:   ["Chest", "Pecho", "胸部", "छाती", "الصدر", "Poitrine", "Peito", "Грудь", "বুক", "سینہ", "Kifua", "Груди"],
  stomach: ["Stomach", "Estómago", "肚子", "पेट", "البطن", "Ventre", "Barriga", "Живот", "পেট", "پیٹ", "Tumbo", "Живіт"],
  back:    ["Back", "Espalda", "背部", "पीठ", "الظهر", "Dos", "Costas", "Спина", "পিঠ", "کمر", "Mgongo", "Спина"],
  arm:     ["Arm", "Brazo", "手臂", "बाँह", "الذراع", "Bras", "Braço", "Рука", "বাহু", "بازو", "Mkono", "Рука"],
  hand:    ["Hand", "Mano", "手", "हाथ", "اليد", "Main", "Mão", "Кисть руки", "হাত", "ہاتھ", "Kiganja", "Кисть руки"],
  leg:     ["Leg", "Pierna", "腿", "टाँग", "الساق", "Jambe", "Perna", "Нога", "পা", "ٹانگ", "Mguu", "Нога"],
  knee:    ["Knee", "Rodilla", "膝盖", "घुटना", "الركبة", "Genou", "Joelho", "Колено", "হাঁটু", "گھٹنا", "Goti", "Коліно"],
  foot:    ["Foot", "Pie", "脚", "पैर", "القدم", "Pied", "Pé", "Стопа", "পায়ের পাতা", "پاؤں", "Unyayo", "Стопа"]
};

/* Interface words (shown in the speaker's language) */
const UI = {
  myLang:    ["My language", "Mi idioma", "我的语言", "मेरी भाषा", "لغتي", "Ma langue", "Meu idioma", "Мой язык", "আমার ভাষা", "میری زبان", "Lugha yangu", "Моя мова"],
  theirLang: ["Their language", "Su idioma", "对方的语言", "उनकी भाषा", "لغتهم", "Leur langue", "Idioma deles", "Их язык", "তাদের ভাষা", "ان کی زبان", "Lugha yao", "Їхня мова"],
  swap:      ["Swap", "Intercambiar", "交换", "अदला-बदली", "تبديل", "Inverser", "Trocar", "Поменять", "অদলবদল", "تبادلہ", "Badilisha", "Поміняти"],
  theme:     ["Theme", "Tema", "主题", "थीम", "المظهر", "Thème", "Tema", "Тема", "থিম", "تھیم", "Mandhari", "Тема"],
  about:     ["About", "Acerca de", "关于", "जानकारी", "حول", "À propos", "Sobre", "О приложении", "সম্পর্কে", "تعارف", "Kuhusu", "Про застосунок"],
  urgent:    ["Urgent", "Urgente", "紧急", "आपातकाल", "طوارئ", "Urgence", "Urgente", "Срочно", "জরুরি", "ہنگامی", "Dharura", "Терміново"],
  health:    ["Health", "Salud", "健康", "स्वास्थ्य", "الصحة", "Santé", "Saúde", "Здоровье", "স্বাস্থ্য", "صحت", "Afya", "Здоров'я"],
  body:      ["Body", "Cuerpo", "身体", "शरीर", "الجسم", "Corps", "Corpo", "Тело", "শরীর", "جسم", "Mwili", "Тіло"],
  basics:    ["Basics", "Básico", "基本需求", "ज़रूरतें", "الأساسيات", "Besoins", "Básico", "Основное", "মৌলিক", "بنیادی", "Mahitaji", "Основне"],
  travel:    ["Travel", "Transporte", "出行", "यात्रा", "التنقل", "Transport", "Transporte", "Транспорт", "যাতায়াত", "سفر", "Usafiri", "Транспорт"],
  people:    ["People", "Personas", "人", "लोग", "الناس", "Personnes", "Pessoas", "Люди", "মানুষ", "لوگ", "Watu", "Люди"],
  words:     ["Words", "Palabras", "词语", "शब्द", "كلمات", "Mots", "Palavras", "Слова", "শব্দ", "الفاظ", "Maneno", "Слова"],
  numbers:   ["Numbers", "Números", "数字", "संख्या", "أرقام", "Chiffres", "Números", "Числа", "সংখ্যা", "نمبر", "Namba", "Числа"],
  time:      ["Time", "Hora", "时间", "समय", "الوقت", "Heure", "Hora", "Время", "সময়", "وقت", "Wakati", "Час"],
  fav:       ["Favourites", "Favoritos", "收藏", "पसंदीदा", "المفضلة", "Favoris", "Favoritos", "Избранное", "প্রিয়", "پسندیدہ", "Vipendwa", "Обране"],
  speak:     ["Speak", "Hablar", "朗读", "बोलें", "تشغيل الصوت", "Lire à voix haute", "Falar", "Озвучить", "বলুন", "بولیں", "Sema", "Озвучити"],
  clear:     ["Clear", "Borrar", "清除", "मिटाएँ", "مسح", "Effacer", "Limpar", "Очистить", "মুছুন", "صاف کریں", "Futa", "Очистити"],
  show:      ["Show", "Mostrar", "展示", "दिखाएँ", "عرض", "Montrer", "Mostrar", "Показать", "দেখান", "دکھائیں", "Onyesha", "Показати"],
  close:     ["Close", "Cerrar", "关闭", "बंद करें", "إغلاق", "Fermer", "Fechar", "Закрыть", "বন্ধ করুন", "بند کریں", "Funga", "Закрити"],
  add:       ["Add to message", "Añadir al mensaje", "加入句子", "संदेश में जोड़ें", "أضف إلى الرسالة", "Ajouter au message", "Adicionar à mensagem", "Добавить в сообщение", "বার্তায় যোগ করুন", "پیغام میں شامل کریں", "Ongeza kwenye ujumbe", "Додати до повідомлення"],
  print:     ["Print", "Imprimir", "打印", "प्रिंट करें", "طباعة", "Imprimer", "Imprimir", "Печать", "প্রিন্ট করুন", "پرنٹ کریں", "Chapisha", "Друк"],
  printThis: ["This category", "Esta categoría", "当前类别", "यह श्रेणी", "هذه الفئة", "Cette catégorie", "Esta categoria", "Эта категория", "এই বিভাগ", "یہ زمرہ", "Kundi hili", "Ця категорія"],
  printAll:  ["All categories", "Todas las categorías", "所有类别", "सभी श्रेणियाँ", "كل الفئات", "Toutes les catégories", "Todas as categorias", "Все категории", "সব বিভাগ", "تمام زمرے", "Makundi yote", "Усі категорії"],
  donate:    ["Support this project", "Apoyar este proyecto", "支持这个项目", "इस प्रोजेक्ट को सहयोग दें", "ادعم هذا المشروع", "Soutenir ce projet", "Apoiar este projeto", "Поддержать проект", "এই প্রকল্পকে সহায়তা করুন", "اس منصوبے کی مدد کریں", "Saidia mradi huu", "Підтримати проєкт"],
  free:      ["This app is free. Donations are optional.", "Esta aplicación es gratuita. Las donaciones son opcionales.", "此应用免费。捐助完全自愿。", "यह ऐप मुफ़्त है। दान देना वैकल्पिक है।", "هذا التطبيق مجاني. التبرعات اختيارية.", "Cette application est gratuite. Les dons sont facultatifs.", "Este aplicativo é gratuito. As doações são opcionais.", "Это приложение бесплатное. Пожертвования добровольны.", "এই অ্যাপটি বিনামূল্যের। অনুদান ঐচ্ছিক।", "یہ ایپ مفت ہے۔ عطیات اختیاری ہیں۔", "Programu hii ni ya bure. Michango ni ya hiari.", "Цей застосунок безкоштовний. Пожертви добровільні."],
  search:    ["Search", "Buscar", "搜索", "खोजें", "بحث", "Rechercher", "Buscar", "Поиск", "খুঁজুন", "تلاش", "Tafuta", "Пошук"],
  write:     ["Write", "Escribir", "书写", "लिखें", "كتابة", "Écrire", "Escrever", "Написать", "লিখুন", "لکھیں", "Andika", "Написати"],
  settings:  ["Settings", "Ajustes", "设置", "सेटिंग", "الإعدادات", "Réglages", "Ajustes", "Настройки", "সেটিংস", "ترتیبات", "Mipangilio", "Налаштування"],
  rights: ["All rights reserved.", "Todos los derechos reservados.", "版权所有。", "सर्वाधिकार सुरक्षित।", "جميع الحقوق محفوظة.", "Tous droits réservés.", "Todos os direitos reservados.", "Все права защищены.", "সর্বস্বত্ব সংরক্ষিত।", "جملہ حقوق محفوظ ہیں۔", "Haki zote zimehifadhiwa.", "Усі права захищено."],
  listen: ["Listen", "Escuchar", "收听", "सुनें", "استمع", "Écouter", "Ouvir", "Слушать", "শুনুন", "سنیں", "Sikiliza", "Слухати"],
  listenOn: ["Read aloud is on. Touch a picture to hear it.", "Lectura en voz alta activada. Toca una imagen para oírla.", "朗读已开启。轻点图片即可听到。", "पढ़कर सुनाना चालू है। सुनने के लिए चित्र को छुएँ।", "القراءة بصوت عالٍ مفعّلة. المس صورة لسماعها.", "Lecture à voix haute activée. Touchez une image pour l'entendre.", "Leitura em voz alta ativada. Toque em uma imagem para ouvir.", "Чтение вслух включено. Коснитесь картинки, чтобы услышать.", "পড়ে শোনানো চালু আছে। শুনতে ছবিতে স্পর্শ করুন।", "پڑھ کر سنانا آن ہے۔ سننے کے لیے تصویر کو چھوئیں۔", "Kusoma kwa sauti kumewashwa. Gusa picha ili kuisikia.", "Читання вголос увімкнено. Торкніться картинки, щоб почути."],
  listenOff: ["Read aloud is off.", "Lectura en voz alta desactivada.", "朗读已关闭。", "पढ़कर सुनाना बंद है।", "القراءة بصوت عالٍ متوقفة.", "Lecture à voix haute désactivée.", "Leitura em voz alta desativada.", "Чтение вслух выключено.", "পড়ে শোনানো বন্ধ আছে।", "پڑھ کر سنانا بند ہے۔", "Kusoma kwa sauti kumezimwa.", "Читання вголос вимкнено."],
  install:   ["Install app", "Instalar app", "安装应用", "ऐप इंस्टॉल करें", "تثبيت التطبيق", "Installer l'appli", "Instalar app", "Установить приложение", "অ্যাপ ইনস্টল করুন", "ایپ انسٹال کریں", "Sakinisha programu", "Встановити застосунок"],
  installIos: ["iPhone: in Safari, tap Share, then “Add to Home Screen”.", "iPhone: en Safari, toca Compartir y luego «Añadir a pantalla de inicio».", "iPhone：在 Safari 中轻点“分享”，然后选择“添加到主屏幕”。", "iPhone: Safari में शेयर पर टैप करें, फिर “होम स्क्रीन में जोड़ें” चुनें।", "iPhone: في Safari، اضغط على «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».", "iPhone : dans Safari, touchez Partager, puis « Sur l'écran d'accueil ».", "iPhone: no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.", "iPhone: в Safari нажмите «Поделиться», затем «На экран „Домой“».", "iPhone: Safari-তে শেয়ার-এ ট্যাপ করুন, তারপর “হোম স্ক্রিনে যোগ করুন”।", "iPhone: Safari میں شیئر پر ٹیپ کریں، پھر ”ہوم اسکرین میں شامل کریں“۔", "iPhone: kwenye Safari, gusa Shiriki, kisha “Ongeza kwenye Skrini ya Mwanzo”.", "iPhone: у Safari торкніться «Поділитися», потім «На початковий екран»."],
  installAndroid: ["Android: open the browser menu (⋮), then “Install app” or “Add to Home screen”.", "Android: abre el menú del navegador (⋮) y elige «Instalar aplicación» o «Añadir a pantalla de inicio».", "Android：打开浏览器菜单 (⋮)，选择“安装应用”或“添加到主屏幕”。", "Android: ब्राउज़र मेन्यू (⋮) खोलें, फिर “ऐप इंस्टॉल करें” या “होम स्क्रीन में जोड़ें” चुनें।", "Android: افتح قائمة المتصفح (⋮) ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».", "Android : ouvrez le menu du navigateur (⋮), puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».", "Android: abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”.", "Android: откройте меню браузера (⋮), затем «Установить приложение» или «Добавить на главный экран».", "Android: ব্রাউজারের মেনু (⋮) খুলুন, তারপর “অ্যাপ ইনস্টল করুন” বা “হোম স্ক্রিনে যোগ করুন”।", "Android: براؤزر کا مینو (⋮) کھولیں، پھر ”ایپ انسٹال کریں“ یا ”ہوم اسکرین میں شامل کریں“۔", "Android: fungua menyu ya kivinjari (⋮), kisha “Sakinisha programu” au “Ongeza kwenye Skrini ya kwanza”.", "Android: відкрийте меню браузера (⋮), потім «Встановити застосунок» або «Додати на головний екран»."],
  apk: ["Download the Android app (APK)", "Descargar la app para Android (APK)", "下载安卓应用（APK）", "Android ऐप डाउनलोड करें (APK)", "تنزيل تطبيق أندرويد (APK)", "Télécharger l'application Android (APK)", "Baixar o app para Android (APK)", "Скачать приложение для Android (APK)", "Android অ্যাপ ডাউনলোড করুন (APK)", "اینڈرائیڈ ایپ ڈاؤن لوڈ کریں (APK)", "Pakua programu ya Android (APK)", "Завантажити застосунок для Android (APK)"],
  apkHow: ["Works without Google Play. Open the downloaded file, and if your phone asks, allow your browser to install apps.", "Funciona sin Google Play. Abre el archivo descargado y, si el teléfono lo pide, permite que tu navegador instale apps.", "无需 Google Play。打开下载的文件；如果手机询问，请允许浏览器安装应用。", "Google Play के बिना चलता है। डाउनलोड की गई फ़ाइल खोलें, और फ़ोन पूछे तो ब्राउज़र को ऐप इंस्टॉल करने की अनुमति दें।", "يعمل دون Google Play. افتح الملف الذي نزّلته، وإذا طلب الهاتف ذلك فاسمح للمتصفح بتثبيت التطبيقات.", "Fonctionne sans Google Play. Ouvrez le fichier téléchargé et, si le téléphone le demande, autorisez votre navigateur à installer des applications.", "Funciona sem o Google Play. Abra o arquivo baixado e, se o celular pedir, permita que o navegador instale apps.", "Работает без Google Play. Откройте скачанный файл и, если телефон спросит, разрешите браузеру устанавливать приложения.", "Google Play ছাড়াই চলে। ডাউনলোড করা ফাইলটি খুলুন, আর ফোন জিজ্ঞেস করলে ব্রাউজারকে অ্যাপ ইনস্টল করার অনুমতি দিন।", "Google Play کے بغیر چلتی ہے۔ ڈاؤن لوڈ کی گئی فائل کھولیں، اور اگر فون پوچھے تو براؤزر کو ایپس انسٹال کرنے کی اجازت دیں۔", "Inafanya kazi bila Google Play. Fungua faili ulilopakua, na simu ikiuliza, ruhusu kivinjari chako kusakinisha programu.", "Працює без Google Play. Відкрийте завантажений файл і, якщо телефон попросить, дозвольте браузеру встановлювати застосунки."],
  textSize:  ["Text size", "Tamaño del texto", "文字大小", "अक्षरों का आकार", "حجم النص", "Taille du texte", "Tamanho do texto", "Размер текста", "লেখার আকার", "متن کا سائز", "Ukubwa wa maandishi", "Розмір тексту"],
  speed:     ["Speech speed", "Velocidad de la voz", "语速", "बोलने की गति", "سرعة الصوت", "Vitesse de la voix", "Velocidade da voz", "Скорость речи", "কথার গতি", "بولنے کی رفتار", "Kasi ya sauti", "Швидкість мовлення"],
  autoSpeak: ["Speak when tapped", "Hablar al tocar", "点击时朗读", "दबाने पर बोलें", "النطق عند الضغط", "Parler au toucher", "Falar ao tocar", "Озвучивать при нажатии", "চাপ দিলে বলুন", "دبانے پر بولیں", "Sema unapogusa", "Озвучувати при натисканні"],
  emergNumbers: ["Emergency numbers", "Números de emergencia", "紧急电话", "आपातकालीन नंबर", "أرقام الطوارئ", "Numéros d'urgence", "Números de emergência", "Экстренные номера", "জরুরি নম্বর", "ہنگامی نمبر", "Namba za dharura", "Екстрені номери"],
  country:   ["Country", "País", "国家", "देश", "البلد", "Pays", "País", "Страна", "দেশ", "ملک", "Nchi", "Країна"],
  numNote:   ["Numbers can change. Check locally.", "Los números pueden cambiar. Confirma en el lugar.", "号码可能变更，请在当地确认。", "नंबर बदल सकते हैं। स्थानीय रूप से जाँच लें।", "قد تتغير الأرقام. تحقق محليًا.", "Les numéros peuvent changer. Vérifiez sur place.", "Os números podem mudar. Confirme no local.", "Номера могут меняться. Уточняйте на месте.", "নম্বর বদলাতে পারে। স্থানীয়ভাবে যাচাই করুন।", "نمبر بدل سکتے ہیں۔ مقامی طور پر تصدیق کریں۔", "Namba zinaweza kubadilika. Thibitisha mahali ulipo.", "Номери можуть змінюватися. Уточнюйте на місці."],
  crisisLine: ["Crisis line", "Línea de crisis", "心理危机热线", "संकट हेल्पलाइन", "خط الأزمات", "Ligne de crise", "Linha de crise", "Кризисная линия", "সংকট হেল্পলাইন", "بحران ہیلپ لائن", "Simu ya msaada wa kihisia", "Кризова лінія"],
  localHelp: ["Local help: food, housing", "Ayuda local: comida, vivienda", "本地援助：食物、住房", "स्थानीय मदद: भोजन, आवास", "مساعدة محلية: طعام، سكن", "Aide locale : nourriture, logement", "Ajuda local: comida, moradia", "Местная помощь: еда, жильё", "স্থানীয় সাহায্য: খাবার, বাসস্থান", "مقامی مدد: خوراک، رہائش", "Msaada wa karibu: chakula, makazi", "Місцева допомога: їжа, житло"],
  poison:    ["Poison help", "Ayuda por envenenamiento", "中毒求助", "ज़हर से जुड़ी मदद", "مساعدة التسمم", "Aide en cas d'empoisonnement", "Ajuda para envenenamento", "Помощь при отравлении", "বিষক্রিয়ায় সাহায্য", "زہر خورانی میں مدد", "Msaada wa sumu", "Допомога при отруєнні"],
  fullscreen: ["Full screen", "Pantalla completa", "全屏", "पूरी स्क्रीन", "ملء الشاشة", "Plein écran", "Tela cheia", "Во весь экран", "পূর্ণ পর্দা", "پوری اسکرین", "Skrini nzima", "На весь екран"],
  hint:      ["Tap pictures to build a message", "Toca imágenes para crear un mensaje", "点击图片组成句子", "संदेश बनाने के लिए चित्र दबाएँ", "اضغط على الصور لتكوين رسالة", "Touchez les images pour composer un message", "Toque nas imagens para criar uma mensagem", "Нажимайте на картинки, чтобы составить сообщение", "বার্তা তৈরি করতে ছবিতে চাপ দিন", "پیغام بنانے کے لیے تصویریں دبائیں", "Gusa picha ili kuunda ujumbe", "Натискайте на картинки, щоб скласти повідомлення"],
  tapHurts:  ["Tap where it hurts", "Toca donde duele", "点击疼痛的部位", "जहाँ दर्द है वहाँ दबाएँ", "اضغط على مكان الألم", "Touchez là où ça fait mal", "Toque onde dói", "Нажмите там, где болит", "যেখানে ব্যথা সেখানে চাপ দিন", "جہاں درد ہے وہاں دبائیں", "Gusa mahali panapouma", "Натисніть там, де болить"],
  noVoice:   ["No voice on this device for this language", "No hay voz para este idioma en este dispositivo", "此设备没有该语言的语音", "इस डिवाइस पर इस भाषा की आवाज़ नहीं है", "لا يوجد صوت لهذه اللغة على هذا الجهاز", "Pas de voix pour cette langue sur cet appareil", "Não há voz para este idioma neste dispositivo", "На этом устройстве нет голоса для этого языка", "এই ডিভাইসে এই ভাষার কণ্ঠ নেই", "اس ڈیوائس پر اس زبان کی آواز نہیں ہے", "Hakuna sauti ya lugha hii kwenye kifaa hiki", "На цьому пристрої немає голосу для цієї мови"],
  noFav:     ["No favourites yet. Open a picture and tap the star.", "Aún no hay favoritos. Abre una imagen y toca la estrella.", "还没有收藏。打开图片并点击星标。", "अभी कोई पसंदीदा नहीं। कोई चित्र खोलें और तारा दबाएँ।", "لا توجد مفضلات بعد. افتح صورة واضغط على النجمة.", "Pas encore de favoris. Ouvrez une image et touchez l'étoile.", "Ainda não há favoritos. Abra uma imagem e toque na estrela.", "Пока нет избранного. Откройте картинку и нажмите на звезду.", "এখনো কোনো প্রিয় নেই। একটি ছবি খুলে তারায় চাপ দিন।", "ابھی کوئی پسندیدہ نہیں۔ کوئی تصویر کھولیں اور ستارہ دبائیں۔", "Bado hakuna vipendwa. Fungua picha kisha gusa nyota.", "Ще немає обраного. Відкрийте картинку й натисніть зірку."],
  disclaimer: [
    "This is not a medical or emergency service. In an emergency, call your local emergency number.",
    "Esto no es un servicio médico ni de emergencia. En una emergencia, llame al número de emergencias local.",
    "这不是医疗或急救服务。遇到紧急情况，请拨打当地的急救电话。",
    "यह कोई चिकित्सा या आपातकालीन सेवा नहीं है। आपात स्थिति में स्थानीय आपातकालीन नंबर पर कॉल करें।",
    "هذا ليس خدمة طبية أو خدمة طوارئ. في حالة الطوارئ، اتصل برقم الطوارئ المحلي.",
    "Ceci n'est pas un service médical ni un service d'urgence. En cas d'urgence, appelez le numéro d'urgence local.",
    "Isto não é um serviço médico nem de emergência. Em caso de emergência, ligue para o número de emergência local.",
    "Это не медицинская и не экстренная служба. В экстренной ситуации звоните по местному номеру экстренной помощи.",
    "এটি কোনো চিকিৎসা বা জরুরি সেবা নয়। জরুরি অবস্থায় স্থানীয় জরুরি নম্বরে ফোন করুন।",
    "یہ کوئی طبی یا ہنگامی سروس نہیں ہے۔ ہنگامی صورت میں مقامی ہنگامی نمبر پر کال کریں۔",
    "Hii si huduma ya matibabu wala ya dharura. Wakati wa dharura, piga namba ya dharura ya eneo lako.",
    "Це не медична і не екстрена служба. У надзвичайній ситуації телефонуйте за місцевим номером екстреної допомоги."
  ],
  privacy: [
    "Nothing you tap leaves this device.",
    "Nada de lo que tocas sale de este dispositivo.",
    "你点击的内容不会离开此设备。",
    "आप जो भी दबाते हैं, वह इस डिवाइस से बाहर नहीं जाता।",
    "لا شيء مما تضغط عليه يغادر هذا الجهاز.",
    "Rien de ce que vous touchez ne quitte cet appareil.",
    "Nada do que você toca sai deste dispositivo.",
    "Ничего из того, что вы нажимаете, не покидает это устройство.",
    "আপনি যা চাপেন তার কিছুই এই ডিভাইসের বাইরে যায় না।",
    "آپ جو کچھ دباتے ہیں وہ اس ڈیوائس سے باہر نہیں جاتا۔",
    "Hakuna unachogusa kinachotoka kwenye kifaa hiki.",
    "Ніщо з того, що ви натискаєте, не залишає цей пристрій."
  ],
  review: [
    "Translations are short and literal. Have a native speaker check them before relying on them.",
    "Las traducciones son breves y literales. Pida a un hablante nativo que las revise antes de confiar en ellas.",
    "译文简短直白。在依赖它们之前，请让母语者核对。",
    "अनुवाद छोटे और शाब्दिक हैं। इन पर भरोसा करने से पहले किसी मूल वक्ता से जाँच कराएँ।",
    "الترجمات قصيرة وحرفية. اطلب من متحدث أصلي مراجعتها قبل الاعتماد عليها.",
    "Les traductions sont courtes et littérales. Faites-les vérifier par un locuteur natif avant de vous y fier.",
    "As traduções são curtas e literais. Peça a um falante nativo que as revise antes de confiar nelas.",
    "Переводы короткие и буквальные. Попросите носителя языка проверить их, прежде чем на них полагаться.",
    "অনুবাদগুলো ছোট ও আক্ষরিক। নির্ভর করার আগে কোনো মাতৃভাষীকে দিয়ে যাচাই করিয়ে নিন।",
    "ترجمے مختصر اور لفظی ہیں۔ ان پر بھروسا کرنے سے پہلے کسی اہلِ زبان سے جانچ کروا لیں۔",
    "Tafsiri ni fupi na za moja kwa moja. Mwombe mzungumzaji asilia azikague kabla ya kuzitegemea.",
    "Переклади короткі й буквальні. Попросіть носія мови перевірити їх, перш ніж на них покладатися."
  ]
};

/* Which tiles appear under which heading */
/* Local emergency numbers: [police, ambulance, fire], or one number for all three.
   Checked against the public list of emergency telephone numbers; numbers can change. */
const EMERGENCY = {
  US: ["911"], CA: ["911"], MX: ["911"], GB: ["999"], IE: ["112"],
  FR: ["17", "15", "18"], DE: ["110", "112", "112"], ES: ["112"], IT: ["112"], PT: ["112"], NL: ["112"],
  BE: ["101", "112", "112"], CH: ["117", "144", "118"], AT: ["133", "144", "122"],
  SE: ["112"], NO: ["112", "113", "110"], DK: ["112"], FI: ["112"], IS: ["112"],
  PL: ["112"], CZ: ["158", "155", "150"], SK: ["158", "155", "150"], HU: ["112"], RO: ["112"], BG: ["112"], HR: ["112"],
  GR: ["100", "166", "199"], TR: ["112"], RU: ["102", "103", "101"], UA: ["102", "103", "101"], BY: ["102", "103", "101"],
  IN: ["112"], PK: ["15", "1122", "16"], BD: ["999"], NP: ["100", "102", "101"], LK: ["119", "110", "110"],
  CN: ["110", "120", "119"], TW: ["110", "119", "119"], HK: ["999"], JP: ["110", "119", "119"], KR: ["112", "119", "119"],
  TH: ["191", "1669", "199"], VN: ["113", "115", "114"], PH: ["911"], ID: ["112"], MY: ["999"], SG: ["999", "995", "995"],
  AU: ["000"], NZ: ["111"],
  ZA: ["10111", "10177", "10177"], KE: ["999"], TZ: ["112", "114", "115"], NG: ["112"], GH: ["112"], ET: ["911"],
  EG: ["122", "123", "180"], MA: ["19", "15", "15"], TN: ["197", "190", "198"],
  SA: ["911"], AE: ["999", "998", "997"], QA: ["999"], KW: ["112"], JO: ["911"], IL: ["100", "101", "102"],
  LB: ["112", "140", "175"], SY: ["112", "110", "113"], IR: ["110", "115", "125"],
  BR: ["190", "192", "193"], AR: ["911"], CL: ["133", "131", "132"], CO: ["123"], PE: ["105", "106", "116"],
  EC: ["911"], UY: ["911"], PY: ["911"], VE: ["911"], CU: ["106", "104", "105"], DO: ["911"], CR: ["911"], PA: ["911"]
};

/* Other useful numbers: [label key, icon, number to dial, number as shown] */
const MORE_NUMBERS = {
  US: [["crisisLine", "sad", "988", "988"], ["localHelp", "home", "211", "211"], ["poison", "medicine", "18002221222", "1-800-222-1222"]]
};

/* The device's time zone gives a first guess at the country, with nothing sent anywhere. */
const TZ_CC = {};
("US:America/New_York,America/Chicago,America/Denver,America/Los_Angeles,America/Phoenix,America/Anchorage,America/Detroit,America/Boise,Pacific/Honolulu,America/Indiana/Indianapolis,America/Kentucky/Louisville;" +
 "CA:America/Toronto,America/Vancouver,America/Edmonton,America/Winnipeg,America/Halifax,America/St_Johns,America/Regina;" +
 "MX:America/Mexico_City,America/Cancun,America/Tijuana,America/Monterrey,America/Merida,America/Chihuahua,America/Hermosillo,America/Mazatlan;" +
 "GB:Europe/London;IE:Europe/Dublin;FR:Europe/Paris;DE:Europe/Berlin,Europe/Busingen;ES:Europe/Madrid,Atlantic/Canary,Africa/Ceuta;IT:Europe/Rome;" +
 "PT:Europe/Lisbon,Atlantic/Madeira,Atlantic/Azores;NL:Europe/Amsterdam;BE:Europe/Brussels;CH:Europe/Zurich;AT:Europe/Vienna;SE:Europe/Stockholm;" +
 "NO:Europe/Oslo;DK:Europe/Copenhagen;FI:Europe/Helsinki;IS:Atlantic/Reykjavik;PL:Europe/Warsaw;CZ:Europe/Prague;SK:Europe/Bratislava;HU:Europe/Budapest;" +
 "RO:Europe/Bucharest;BG:Europe/Sofia;HR:Europe/Zagreb;GR:Europe/Athens;TR:Europe/Istanbul;" +
 "RU:Europe/Moscow,Europe/Kaliningrad,Europe/Samara,Europe/Volgograd,Asia/Yekaterinburg,Asia/Omsk,Asia/Novosibirsk,Asia/Krasnoyarsk,Asia/Irkutsk,Asia/Yakutsk,Asia/Vladivostok,Asia/Magadan,Asia/Kamchatka;" +
 "UA:Europe/Kyiv,Europe/Kiev;BY:Europe/Minsk;IN:Asia/Kolkata,Asia/Calcutta;PK:Asia/Karachi;BD:Asia/Dhaka;NP:Asia/Kathmandu,Asia/Katmandu;LK:Asia/Colombo;" +
 "CN:Asia/Shanghai,Asia/Urumqi;TW:Asia/Taipei;HK:Asia/Hong_Kong;JP:Asia/Tokyo;KR:Asia/Seoul;TH:Asia/Bangkok;VN:Asia/Ho_Chi_Minh,Asia/Saigon;PH:Asia/Manila;" +
 "ID:Asia/Jakarta,Asia/Makassar,Asia/Jayapura,Asia/Pontianak;MY:Asia/Kuala_Lumpur,Asia/Kuching;SG:Asia/Singapore;" +
 "AU:Australia/Sydney,Australia/Melbourne,Australia/Brisbane,Australia/Perth,Australia/Adelaide,Australia/Darwin,Australia/Hobart;NZ:Pacific/Auckland;" +
 "ZA:Africa/Johannesburg;KE:Africa/Nairobi;TZ:Africa/Dar_es_Salaam;NG:Africa/Lagos;GH:Africa/Accra;ET:Africa/Addis_Ababa;EG:Africa/Cairo;MA:Africa/Casablanca;TN:Africa/Tunis;" +
 "SA:Asia/Riyadh;AE:Asia/Dubai;QA:Asia/Qatar;KW:Asia/Kuwait;JO:Asia/Amman;IL:Asia/Jerusalem;LB:Asia/Beirut;SY:Asia/Damascus;IR:Asia/Tehran;" +
 "BR:America/Sao_Paulo,America/Manaus,America/Bahia,America/Fortaleza,America/Recife,America/Belem,America/Cuiaba,America/Campo_Grande,America/Porto_Velho,America/Rio_Branco;" +
 "AR:America/Argentina/Buenos_Aires,America/Buenos_Aires,America/Argentina/Cordoba,America/Argentina/Mendoza;CL:America/Santiago;CO:America/Bogota;PE:America/Lima;" +
 "EC:America/Guayaquil;UY:America/Montevideo;PY:America/Asuncion;VE:America/Caracas;CU:America/Havana;DO:America/Santo_Domingo;CR:America/Costa_Rica;PA:America/Panama"
).split(";").forEach(row => { const p = row.split(":"); p[1].split(",").forEach(z => { TZ_CC[z] = p[0]; }); });

const CATS = [
  { id: "search",  icon: "_search",  tiles: [] },
  { id: "urgent",  icon: "danger",   tiles: ["help", "pain", "doctor", "hospital", "ambulance", "police", "lost", "danger", "fire"] },
  { id: "health",  icon: "medicine", tiles: ["hurts", "medicine", "pharmacy", "allergy", "fever", "sick", "vomit", "diarrhea", "cough", "dizzy", "breathe", "heart", "bleeding", "injury", "pregnant", "diabetes"] },
  { id: "body",    icon: "hurts",    tiles: [] },
  { id: "basics",  icon: "water",    tiles: ["water", "food", "toilet", "sleep", "shelter", "blanket", "cold", "hot", "shower", "clothes", "baby", "milk", "diaper", "money", "home"] },
  { id: "travel",  icon: "bus",      tiles: ["where", "bus", "train", "taxi", "airport", "hotel", "embassy", "ticket", "address", "phone", "charge", "internet", "passport"] },
  { id: "people",  icon: "family",   tiles: ["yes", "no", "please", "thanks", "hello", "sorry", "family", "child", "mother", "father", "interpreter", "afraid", "sad", "fine", "nounderstand", "slowly", "wait"] },
  { id: "words",   icon: "need",     tiles: ["need", "have", "nothave", "where", "what", "when", "howmuch", "little", "lot", "now", "yes", "no"] },
  { id: "write",   icon: "_pencil",  tiles: [] },
  { id: "numbers", icon: "_numbers", tiles: [] },
  { id: "time",    icon: "_clock",   tiles: [] },
  { id: "fav",     icon: "_star",    tiles: [] }
];
