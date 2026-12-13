// Purpose: Copy for the home conversion path - messenger CTAs, where leads
// leak, how the pilot works, the main offer, FAQ, and the closing CTA.
// Scope: One offer (AI administrator for messengers) for service businesses
// in Georgia / CIS; prices mirror the published Starter and Fixed build.
import type { Locale } from "@/i18n/config";

type Item = { title: string; body: string };

export type OfferCopy = {
  cta: {
    whatsapp: string;
    telegram: string;
    demo: string;
    note: string;
    prefill: string;
  };
  problem: { label: string; heading: string; items: Item[] };
  how: { label: string; heading: string; steps: Item[] };
  pricing: {
    label: string;
    heading: string;
    name: string;
    price: string;
    priceNote: string;
    includes: string[];
    pilot: string;
    otherTitle: string;
    otherBody: string;
    otherLink: string;
  };
  faq: { label: string; heading: string; items: Item[] };
  final: { heading: string; body: string };
};

export const offerCopy: Record<Locale, OfferCopy> = {
  en: {
    cta: {
      whatsapp: "Message us on WhatsApp",
      telegram: "Telegram",
      demo: "Book a free 15-minute demo",
      note: "We reply within one business day. No sales script.",
      prefill: "Hi! I'd like an AI administrator for my business.",
    },
    problem: {
      label: "Where leads leak",
      heading: "Most service businesses lose leads in the first hour.",
      items: [
        {
          title: "Evenings and weekends",
          body: "Messages that arrive after hours wait until morning. By then the client has booked someone else.",
        },
        {
          title: "Slow first reply",
          body: "Your admin is busy with the clients in front of them. A reply two hours later rarely turns into a booking.",
        },
        {
          title: "The same questions all day",
          body: "Price, address, free slots. Your team answers them dozens of times a day instead of selling.",
        },
      ],
    },
    how: {
      label: "How it works",
      heading: "From first call to a working agent in three steps.",
      steps: [
        {
          title: "15-minute call",
          body: "We look at your recent messages and pick one channel and one job: answering, qualifying, or booking.",
        },
        {
          title: "Two-week pilot",
          body: "The agent runs on your real conversations in WhatsApp, Telegram or Instagram. You see every reply and every rule.",
        },
        {
          title: "Launch after the test",
          body: "We launch only when the written conditions pass: accuracy, reply speed, and no action outside your rules. Then a monthly subscription.",
        },
      ],
    },
    pricing: {
      label: "Pricing",
      heading: "One agent, one clear price.",
      name: "AI administrator",
      price: "from $199/mo",
      priceNote: "Setup included",
      includes: [
        "Replies 24/7 in WhatsApp, Telegram, Instagram or website chat",
        "Answers prices, address and services from your own information",
        "Books clients into your calendar or CRM",
        "Hands complex or sensitive cases to a person",
        "Works in Russian, English, Georgian and Armenian",
      ],
      pilot: "Two-week pilot. You pay after it passes the written test.",
      otherTitle: "Need something bigger?",
      otherBody: "Custom workflows, voice agents and CRM integrations - fixed build from $1,900. Rescue of AI-built products - from $1,900.",
      otherLink: "See all solutions",
    },
    faq: {
      label: "FAQ",
      heading: "Questions owners ask before the pilot.",
      items: [
        {
          title: "Will the agent tell my client something wrong?",
          body: "It answers only from information you approve. Anything outside it goes to a person. During the pilot you see every reply before launch.",
        },
        {
          title: "Which channels do you connect?",
          body: "WhatsApp, Telegram, Instagram and website chat. We start with the one that brings most of your leads.",
        },
        {
          title: "What if the pilot fails the test?",
          body: "We fix it and run the test again. You do not pay for a pilot that did not pass.",
        },
        {
          title: "Do I need a CRM?",
          body: "No. A Google Calendar is enough to start. If you already use a CRM, we connect the agent to it.",
        },
        {
          title: "Who builds and supports it?",
          body: "David Hakobyan and the Dali team in Tbilisi. You talk to the people who build the system, not to a reseller.",
        },
      ],
    },
    final: {
      heading: "Show us your last 20 client messages.",
      body: "In 15 minutes we will tell you where leads are lost and how the agent would answer them.",
    },
  },
  ru: {
    cta: {
      whatsapp: "Написать в WhatsApp",
      telegram: "Telegram",
      demo: "Бесплатное демо 15 минут",
      note: "Отвечаем в течение рабочего дня. Без скриптов продаж.",
      prefill: "Здравствуйте! Хочу AI-администратора для своего бизнеса.",
    },
    problem: {
      label: "Где теряются заявки",
      heading: "Большинство сервисных бизнесов теряют заявки в первый же час.",
      items: [
        {
          title: "Вечером и в выходные",
          body: "Сообщения после закрытия ждут до утра. К этому времени клиент уже записался к другим.",
        },
        {
          title: "Долгий первый ответ",
          body: "Администратор занят клиентами на месте. Ответ через два часа редко превращается в запись.",
        },
        {
          title: "Одни и те же вопросы",
          body: "Цена, адрес, свободное время. Команда отвечает на них десятки раз в день вместо того, чтобы продавать.",
        },
      ],
    },
    how: {
      label: "Как это работает",
      heading: "От первого звонка до работающего агента за три шага.",
      steps: [
        {
          title: "Звонок 15 минут",
          body: "Смотрим ваши последние переписки и выбираем один канал и одну задачу: ответы, квалификация или запись.",
        },
        {
          title: "Пилот две недели",
          body: "Агент работает на ваших реальных переписках в WhatsApp, Telegram или Instagram. Вы видите каждый ответ и каждое правило.",
        },
        {
          title: "Запуск после теста",
          body: "Запускаем, только когда выполнены письменные условия: точность, скорость ответа и никаких действий вне ваших правил. Дальше ежемесячная подписка.",
        },
      ],
    },
    pricing: {
      label: "Цена",
      heading: "Один агент, одна понятная цена.",
      name: "AI-администратор",
      price: "от $199/мес",
      priceNote: "Настройка включена",
      includes: [
        "Отвечает 24/7 в WhatsApp, Telegram, Instagram или чате на сайте",
        "Называет цены, адрес и услуги по вашей информации",
        "Записывает клиентов в календарь или CRM",
        "Передаёт сложные и деликатные случаи человеку",
        "Говорит на русском, английском, грузинском и армянском",
      ],
      pilot: "Пилот две недели. Оплата после того, как он прошёл письменный тест.",
      otherTitle: "Нужно что-то больше?",
      otherBody: "Свои сценарии, голосовые агенты и интеграции с CRM - фиксированная разработка от $1,900. Доводка продуктов, собранных с AI, - от $1,900.",
      otherLink: "Все решения",
    },
    faq: {
      label: "Вопросы",
      heading: "Что спрашивают владельцы перед пилотом.",
      items: [
        {
          title: "Агент не скажет клиенту лишнего?",
          body: "Он отвечает только по информации, которую вы утвердили. Всё остальное передаёт человеку. Во время пилота вы видите каждый ответ до запуска.",
        },
        {
          title: "Какие каналы подключаете?",
          body: "WhatsApp, Telegram, Instagram и чат на сайте. Начинаем с того, откуда приходит больше всего заявок.",
        },
        {
          title: "Что если пилот не пройдёт тест?",
          body: "Мы исправляем и проводим тест заново. За пилот, который не прошёл тест, вы не платите.",
        },
        {
          title: "Нужна ли CRM?",
          body: "Нет. Для начала хватит Google Календаря. Если CRM уже есть, подключим агента к ней.",
        },
        {
          title: "Кто делает и поддерживает?",
          body: "Давид Акопян и команда Dali в Тбилиси. Вы общаетесь с теми, кто строит систему, а не с перекупщиком.",
        },
      ],
    },
    final: {
      heading: "Покажите нам 20 последних сообщений от клиентов.",
      body: "За 15 минут скажем, где теряются заявки и как агент ответил бы на них.",
    },
  },
  ge: {
    cta: {
      whatsapp: "მოგვწერეთ WhatsApp-ში",
      telegram: "Telegram",
      demo: "უფასო დემო 15 წუთი",
      note: "გპასუხობთ ერთი სამუშაო დღის განმავლობაში.",
      prefill: "გამარჯობა! მინდა AI ადმინისტრატორი ჩემი ბიზნესისთვის.",
    },
    problem: {
      label: "სად იკარგება მოთხოვნები",
      heading: "სერვისული ბიზნესების უმეტესობა მოთხოვნებს პირველივე საათში კარგავს.",
      items: [
        {
          title: "საღამოს და შაბათ-კვირას",
          body: "სამუშაო საათების შემდეგ მოსული შეტყობინებები დილამდე ელოდება. ამ დროს კლიენტი უკვე სხვასთან არის ჩაწერილი.",
        },
        {
          title: "ნელი პირველი პასუხი",
          body: "ადმინისტრატორი ადგილზე მყოფი კლიენტებით არის დაკავებული. ორი საათის შემდეგ გაცემული პასუხი იშვიათად მთავრდება ჩაწერით.",
        },
        {
          title: "ერთი და იგივე კითხვები",
          body: "ფასი, მისამართი, თავისუფალი დრო. გუნდი მათ დღეში ათჯერ პასუხობს, გაყიდვის ნაცვლად.",
        },
      ],
    },
    how: {
      label: "როგორ მუშაობს",
      heading: "პირველი ზარიდან მომუშავე აგენტამდე სამ ნაბიჯში.",
      steps: [
        {
          title: "ზარი 15 წუთი",
          body: "ვათვალიერებთ თქვენს ბოლო მიმოწერებს და ვირჩევთ ერთ არხს და ერთ ამოცანას: პასუხი, კვალიფიკაცია ან ჩაწერა.",
        },
        {
          title: "ორკვირიანი პილოტი",
          body: "აგენტი მუშაობს თქვენს რეალურ მიმოწერებზე WhatsApp-ში, Telegram-ში ან Instagram-ში. ხედავთ ყველა პასუხს და ყველა წესს.",
        },
        {
          title: "გაშვება ტესტის შემდეგ",
          body: "ვუშვებთ მხოლოდ მაშინ, როცა წერილობითი პირობები სრულდება: სიზუსტე, პასუხის სიჩქარე და არანაირი ქმედება თქვენი წესების გარეთ. შემდეგ ყოველთვიური გამოწერა.",
        },
      ],
    },
    pricing: {
      label: "ფასი",
      heading: "ერთი აგენტი, ერთი გასაგები ფასი.",
      name: "AI ადმინისტრატორი",
      price: "$199/თვე-დან",
      priceNote: "დაყენება შედის",
      includes: [
        "პასუხობს 24/7 WhatsApp-ში, Telegram-ში, Instagram-ში ან საიტის ჩატში",
        "ასახელებს ფასებს, მისამართს და სერვისებს თქვენი ინფორმაციით",
        "ჩაწერს კლიენტებს კალენდარში ან CRM-ში",
        "რთულ შემთხვევებს ადამიანს გადასცემს",
        "საუბრობს ქართულად, რუსულად, ინგლისურად და სომხურად",
      ],
      pilot: "ორკვირიანი პილოტი. იხდით მას შემდეგ, რაც წერილობით ტესტს ჩააბარებს.",
      otherTitle: "გჭირდებათ მეტი?",
      otherBody: "ინდივიდუალური პროცესები, ხმოვანი აგენტები და CRM ინტეგრაციები - ფიქსირებული ფასი $1,900-დან. AI-ით აწყობილი პროდუქტების გამართვა - $1,900-დან.",
      otherLink: "ყველა გადაწყვეტა",
    },
    faq: {
      label: "კითხვები",
      heading: "რას კითხულობენ მფლობელები პილოტამდე.",
      items: [
        {
          title: "აგენტი კლიენტს არასწორს ხომ არ ეტყვის?",
          body: "ის პასუხობს მხოლოდ თქვენ მიერ დამტკიცებული ინფორმაციით. დანარჩენს ადამიანს გადასცემს. პილოტის დროს ხედავთ ყველა პასუხს გაშვებამდე.",
        },
        {
          title: "რომელ არხებს აკავშირებთ?",
          body: "WhatsApp, Telegram, Instagram და საიტის ჩატი. ვიწყებთ იმით, საიდანაც ყველაზე მეტი მოთხოვნა მოდის.",
        },
        {
          title: "რა მოხდება, თუ პილოტი ტესტს ვერ ჩააბარებს?",
          body: "ვასწორებთ და ტესტს თავიდან ვატარებთ. პილოტში, რომელმაც ტესტი ვერ ჩააბარა, არ იხდით.",
        },
        {
          title: "მჭირდება CRM?",
          body: "არა. დასაწყისისთვის Google Calendar საკმარისია. თუ CRM უკვე გაქვთ, აგენტს მას დავუკავშირებთ.",
        },
        {
          title: "ვინ აკეთებს და უჭერს მხარს?",
          body: "დავით აკობიანი და Dali-ს გუნდი თბილისში. თქვენ ესაუბრებით მათ, ვინც სისტემას აშენებს.",
        },
      ],
    },
    final: {
      heading: "გვაჩვენეთ კლიენტების ბოლო 20 შეტყობინება.",
      body: "15 წუთში გეტყვით, სად იკარგება მოთხოვნები და როგორ უპასუხებდა მათ აგენტი.",
    },
  },
  arm: {
    cta: {
      whatsapp: "Գրեք WhatsApp-ով",
      telegram: "Telegram",
      demo: "Անվճար դեմո 15 րոպե",
      note: "Պատասխանում ենք մեկ աշխատանքային օրվա ընթացքում։",
      prefill: "Բարև։ Ուզում եմ AI ադմինիստրատոր իմ բիզնեսի համար։",
    },
    problem: {
      label: "Որտեղ են կորչում հայտերը",
      heading: "Ծառայությունների բիզնեսների մեծ մասը հայտեր է կորցնում առաջին իսկ ժամում։",
      items: [
        {
          title: "Երեկոյան և հանգստյան օրերին",
          body: "Աշխատանքային ժամերից հետո եկած հաղորդագրությունները սպասում են մինչև առավոտ։ Այդ ժամանակ հաճախորդն արդեն գրանցվել է ուրիշի մոտ։",
        },
        {
          title: "Դանդաղ առաջին պատասխան",
          body: "Ադմինիստրատորը զբաղված է տեղում գտնվող հաճախորդներով։ Երկու ժամ անց տրված պատասխանը հազվադեպ է վերածվում գրանցման։",
        },
        {
          title: "Նույն հարցերը ամբողջ օրը",
          body: "Գին, հասցե, ազատ ժամեր։ Թիմը դրանց պատասխանում է օրական տասնյակ անգամ՝ վաճառելու փոխարեն։",
        },
      ],
    },
    how: {
      label: "Ինչպես է աշխատում",
      heading: "Առաջին զանգից մինչև աշխատող գործակալ՝ երեք քայլով։",
      steps: [
        {
          title: "Զանգ 15 րոպե",
          body: "Նայում ենք ձեր վերջին նամակագրությունները և ընտրում մեկ ալիք ու մեկ խնդիր՝ պատասխան, որակավորում կամ գրանցում։",
        },
        {
          title: "Երկշաբաթյա պիլոտ",
          body: "Գործակալն աշխատում է ձեր իրական նամակագրությունների վրա WhatsApp-ում, Telegram-ում կամ Instagram-ում։ Դուք տեսնում եք յուրաքանչյուր պատասխան և կանոն։",
        },
        {
          title: "Գործարկում թեստից հետո",
          body: "Գործարկում ենք միայն երբ գրավոր պայմանները կատարված են՝ ճշգրտություն, պատասխանի արագություն և ոչ մի գործողություն ձեր կանոններից դուրս։ Հետո՝ ամսական բաժանորդագրություն։",
        },
      ],
    },
    pricing: {
      label: "Գին",
      heading: "Մեկ գործակալ, մեկ հստակ գին։",
      name: "AI ադմինիստրատոր",
      price: "$199/ամիս-ից",
      priceNote: "Կարգավորումը ներառված է",
      includes: [
        "Պատասխանում է 24/7 WhatsApp-ում, Telegram-ում, Instagram-ում կամ կայքի չատում",
        "Նշում է գները, հասցեն և ծառայությունները ձեր տվյալներով",
        "Գրանցում է հաճախորդներին օրացույցում կամ CRM-ում",
        "Բարդ դեպքերը փոխանցում է մարդուն",
        "Խոսում է հայերեն, ռուսերեն, անգլերեն և վրացերեն",
      ],
      pilot: "Երկշաբաթյա պիլոտ։ Վճարում եք այն բանից հետո, երբ այն անցնում է գրավոր թեստը։",
      otherTitle: "Պե՞տք է ավելին։",
      otherBody: "Անհատական գործընթացներ, ձայնային գործակալներ և CRM ինտեգրումներ՝ ֆիքսված գին $1,900-ից։ AI-ով հավաքված արտադրանքի կարգավորում՝ $1,900-ից։",
      otherLink: "Բոլոր լուծումները",
    },
    faq: {
      label: "Հարցեր",
      heading: "Ինչ են հարցնում սեփականատերերը պիլոտից առաջ։",
      items: [
        {
          title: "Գործակալը հաճախորդին սխալ բան չի՞ ասի։",
          body: "Այն պատասխանում է միայն ձեր հաստատած տեղեկությամբ։ Մնացածը փոխանցում է մարդուն։ Պիլոտի ընթացքում տեսնում եք յուրաքանչյուր պատասխան գործարկումից առաջ։",
        },
        {
          title: "Որ ալիքներն եք միացնում։",
          body: "WhatsApp, Telegram, Instagram և կայքի չատ։ Սկսում ենք այն ալիքից, որտեղից գալիս են ամենաշատ հայտերը։",
        },
        {
          title: "Ի՞նչ, եթե պիլոտը թեստը չանցնի։",
          body: "Ուղղում ենք և թեստը կրկնում։ Չանցած պիլոտի համար դուք չեք վճարում։",
        },
        {
          title: "CRM պե՞տք է։",
          body: "Ոչ։ Սկզբի համար Google Calendar-ը բավական է։ Եթե CRM արդեն ունեք, գործակալին կմիացնենք դրան։",
        },
        {
          title: "Ով է կառուցում և աջակցում։",
          body: "Դավիթ Հակոբյանը և Dali-ի թիմը Թբիլիսիում։ Դուք խոսում եք նրանց հետ, ովքեր կառուցում են համակարգը։",
        },
      ],
    },
    final: {
      heading: "Ցույց տվեք հաճախորդների վերջին 20 հաղորդագրությունները։",
      body: "15 րոպեում կասենք, որտեղ են կորչում հայտերը և ինչպես կպատասխաներ գործակալը։",
    },
  },
};
