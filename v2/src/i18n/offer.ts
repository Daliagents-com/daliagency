// Purpose: Copy for the home conversion path - messenger CTAs, which agents
// we build, how the pilot works, the main offer, FAQ, and the closing CTA.
// Scope: Main offer is custom agent development (fixed build from $1,900,
// 30-day pilot, invoice after the acceptance test - same terms as /hire).
// Packaged Starter, Agent Care and Rescue stay as secondary options.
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
      demo: "Book a free workflow audit",
      note: "We reply within one business day. No sales script.",
      prefill: "Hi! I'd like to discuss a custom AI agent for my business.",
    },
    problem: {
      label: "What we build",
      heading: "Agents that take over a whole process, not just a chat window.",
      items: [
        {
          title: "Lead response and qualification",
          body: "Replies in WhatsApp, Telegram, Instagram and email within seconds, asks the right questions and books the call.",
        },
        {
          title: "Sales assistant",
          body: "Writes follow-ups, updates the CRM after every conversation and flags deals that are going cold.",
        },
        {
          title: "Support inbox",
          body: "Answers routine questions from your knowledge base and hands the rest to a person with full context.",
        },
        {
          title: "Knowledge assistant",
          body: "Your team asks in plain language and gets answers from your documents, with the source.",
        },
        {
          title: "Documents and back office",
          body: "Reads invoices, contracts and forms, extracts the data and enters it where it belongs.",
        },
        {
          title: "Voice agent",
          body: "Picks up missed calls, takes orders or bookings and creates a task for your team.",
        },
      ],
    },
    how: {
      label: "How it works",
      heading: "From the first call to a working agent in three steps.",
      steps: [
        {
          title: "Free workflow audit",
          body: "30 minutes with the person who builds the system. We rank three workflows by return and give you a fixed price range.",
        },
        {
          title: "30-day pilot",
          body: "We build the agent inside your tools and run it on real data. You see every action and every rule before anything goes live.",
        },
        {
          title: "Pay after the test",
          body: "The invoice is due only when every written condition passes. Then we add the next workflow or hand the system to your team.",
        },
      ],
    },
    pricing: {
      label: "Pricing",
      heading: "A fixed price for each workflow.",
      name: "Custom AI agent",
      price: "from $1,900",
      priceNote: "Fixed price per workflow",
      includes: [
        "One business process automated end to end",
        "Connected to your CRM, messengers, email and documents",
        "Human approval for sensitive actions",
        "Acceptance test written before we build",
        "You own the code, prompts and data",
      ],
      pilot: "30-day fixed-scope pilot. The invoice waits until the written test passes.",
      otherTitle: "Smaller start or ongoing support?",
      otherBody: "Ready-made agent for one narrow task - from $199/mo, setup included. Monitoring and improvement of live agents - from $390/mo. Rescue of AI-built products - from $1,900.",
      otherLink: "See all solutions",
    },
    faq: {
      label: "FAQ",
      heading: "Questions owners ask before the pilot.",
      items: [
        {
          title: "How much does a custom agent cost?",
          body: "From $1,900 fixed for one workflow. After the free audit you get a price range, and the final price is fixed in the scope before we start.",
        },
        {
          title: "How long does it take?",
          body: "The pilot has a fixed scope and runs for 30 days, including the acceptance test.",
        },
        {
          title: "What if the agent fails the test?",
          body: "We fix it and run the test again. You do not pay for a pilot that did not pass.",
        },
        {
          title: "Will it work with our tools?",
          body: "Yes. We build inside what you already use: CRM, messengers, email, Google Workspace, spreadsheets or your own APIs.",
        },
        {
          title: "Who owns the result?",
          body: "You do - the code, prompts, data and documentation.",
        },
        {
          title: "Who builds it?",
          body: "David Hakobyan and the Dali team in Tbilisi. You talk directly to the people who build the system.",
        },
      ],
    },
    final: {
      heading: "Name one process that eats your team's time.",
      body: "In a free 30-minute audit we rank three workflows by return and give you a fixed price range.",
    },
  },
  ru: {
    cta: {
      whatsapp: "Написать в WhatsApp",
      telegram: "Telegram",
      demo: "Бесплатный аудит процессов",
      note: "Отвечаем в течение рабочего дня. Без скриптов продаж.",
      prefill: "Здравствуйте! Хочу обсудить AI-агента под мой бизнес.",
    },
    problem: {
      label: "Что мы делаем",
      heading: "Агенты, которые берут на себя весь процесс, а не просто чат.",
      items: [
        {
          title: "Ответ и квалификация заявок",
          body: "Отвечает в WhatsApp, Telegram, Instagram и почте за секунды, задаёт нужные вопросы и назначает звонок.",
        },
        {
          title: "Помощник отдела продаж",
          body: "Пишет follow-up, обновляет CRM после каждого разговора и подсвечивает сделки, которые остывают.",
        },
        {
          title: "Поддержка клиентов",
          body: "Отвечает на типовые вопросы по вашей базе знаний, остальное передаёт человеку с полным контекстом.",
        },
        {
          title: "База знаний для команды",
          body: "Сотрудники спрашивают простым языком и получают ответы из ваших документов со ссылкой на источник.",
        },
        {
          title: "Документы и бэк-офис",
          body: "Читает счета, договоры и анкеты, извлекает данные и вносит их туда, где они нужны.",
        },
        {
          title: "Голосовой агент",
          body: "Перезванивает на пропущенные звонки, принимает заказы и записи и создаёт задачу для команды.",
        },
      ],
    },
    how: {
      label: "Как это работает",
      heading: "От первого звонка до работающего агента за три шага.",
      steps: [
        {
          title: "Бесплатный аудит",
          body: "30 минут с тем, кто строит систему. Ранжируем три процесса по отдаче и даём фиксированный диапазон цены.",
        },
        {
          title: "Пилот 30 дней",
          body: "Строим агента в ваших инструментах и запускаем на реальных данных. Вы видите каждое действие и каждое правило до запуска.",
        },
        {
          title: "Оплата после теста",
          body: "Счёт выставляется только когда выполнены все письменные условия. Дальше добавляем следующий процесс или передаём систему вашей команде.",
        },
      ],
    },
    pricing: {
      label: "Цена",
      heading: "Фиксированная цена за каждый процесс.",
      name: "AI-агент под ваш бизнес",
      price: "от $1,900",
      priceNote: "Фиксированная цена за процесс",
      includes: [
        "Один бизнес-процесс автоматизирован от начала до конца",
        "Подключение к вашей CRM, мессенджерам, почте и документам",
        "Подтверждение человеком для чувствительных действий",
        "Приёмочный тест написан до начала разработки",
        "Код, промпты и данные принадлежат вам",
      ],
      pilot: "Пилот 30 дней с фиксированным объёмом. Счёт ждёт, пока не пройден письменный тест.",
      otherTitle: "Начать с малого или нужна поддержка?",
      otherBody: "Готовый агент для одной узкой задачи - от $199/мес, настройка включена. Мониторинг и улучшение работающих агентов - от $390/мес. Доводка продуктов, собранных с AI, - от $1,900.",
      otherLink: "Все решения",
    },
    faq: {
      label: "Вопросы",
      heading: "Что спрашивают владельцы перед пилотом.",
      items: [
        {
          title: "Сколько стоит агент под заказ?",
          body: "От $1,900 фиксированно за один процесс. После бесплатного аудита вы получаете диапазон цены, а итоговая цена фиксируется в объёме работ до старта.",
        },
        {
          title: "Сколько это занимает?",
          body: "Пилот с фиксированным объёмом длится 30 дней, включая приёмочный тест.",
        },
        {
          title: "Что если агент не пройдёт тест?",
          body: "Мы исправляем и проводим тест заново. За пилот, который не прошёл тест, вы не платите.",
        },
        {
          title: "Будет ли работать с нашими инструментами?",
          body: "Да. Мы строим внутри того, чем вы уже пользуетесь: CRM, мессенджеры, почта, Google Workspace, таблицы или ваши API.",
        },
        {
          title: "Кому принадлежит результат?",
          body: "Вам - код, промпты, данные и документация.",
        },
        {
          title: "Кто делает?",
          body: "Давид Акопян и команда Dali в Тбилиси. Вы общаетесь напрямую с теми, кто строит систему.",
        },
      ],
    },
    final: {
      heading: "Назовите один процесс, который съедает время команды.",
      body: "На бесплатном 30-минутном аудите мы ранжируем три процесса по отдаче и дадим фиксированный диапазон цены.",
    },
  },
  ge: {
    cta: {
      whatsapp: "მოგვწერეთ WhatsApp-ში",
      telegram: "Telegram",
      demo: "უფასო პროცესების აუდიტი",
      note: "გპასუხობთ ერთი სამუშაო დღის განმავლობაში.",
      prefill: "გამარჯობა! მინდა განვიხილო AI აგენტი ჩემი ბიზნესისთვის.",
    },
    problem: {
      label: "რას ვაკეთებთ",
      heading: "აგენტები, რომლებიც მთელ პროცესს იღებენ თავზე და არა მხოლოდ ჩატს.",
      items: [
        {
          title: "მოთხოვნებზე პასუხი და კვალიფიკაცია",
          body: "პასუხობს WhatsApp-ში, Telegram-ში, Instagram-სა და ელფოსტაში წამებში, სვამს საჭირო კითხვებს და ნიშნავს ზარს.",
        },
        {
          title: "გაყიდვების ასისტენტი",
          body: "წერს follow-up-ებს, ყოველი საუბრის შემდეგ ანახლებს CRM-ს და აჩვენებს გაციებულ გარიგებებს.",
        },
        {
          title: "კლიენტების მხარდაჭერა",
          body: "სტანდარტულ კითხვებს თქვენი ცოდნის ბაზით პასუხობს, დანარჩენს სრული კონტექსტით ადამიანს გადასცემს.",
        },
        {
          title: "ცოდნის ასისტენტი",
          body: "გუნდი სვამს კითხვას მარტივი ენით და იღებს პასუხს თქვენი დოკუმენტებიდან, წყაროს მითითებით.",
        },
        {
          title: "დოკუმენტები და ბექ-ოფისი",
          body: "კითხულობს ინვოისებს, ხელშეკრულებებს და ფორმებს, ამოიღებს მონაცემებს და შეაქვს საჭირო ადგილას.",
        },
        {
          title: "ხმოვანი აგენტი",
          body: "უპასუხებს გამოტოვებულ ზარებს, იღებს შეკვეთებს ან ჩაწერებს და გუნდისთვის ქმნის დავალებას.",
        },
      ],
    },
    how: {
      label: "როგორ მუშაობს",
      heading: "პირველი ზარიდან მომუშავე აგენტამდე სამ ნაბიჯში.",
      steps: [
        {
          title: "უფასო აუდიტი",
          body: "30 წუთი იმ ადამიანთან, ვინც სისტემას აშენებს. ვალაგებთ სამ პროცესს სარგებლის მიხედვით და გაძლევთ ფიქსირებულ ფასის დიაპაზონს.",
        },
        {
          title: "30-დღიანი პილოტი",
          body: "ვაშენებთ აგენტს თქვენს ინსტრუმენტებში და ვუშვებთ რეალურ მონაცემებზე. ხედავთ ყველა ქმედებას და წესს გაშვებამდე.",
        },
        {
          title: "გადახდა ტესტის შემდეგ",
          body: "ინვოისი მხოლოდ მაშინ იწერება, როცა ყველა წერილობითი პირობა სრულდება. შემდეგ ვამატებთ შემდეგ პროცესს ან სისტემას თქვენს გუნდს გადავცემთ.",
        },
      ],
    },
    pricing: {
      label: "ფასი",
      heading: "ფიქსირებული ფასი თითოეულ პროცესზე.",
      name: "AI აგენტი თქვენი ბიზნესისთვის",
      price: "$1,900-დან",
      priceNote: "ფიქსირებული ფასი პროცესზე",
      includes: [
        "ერთი ბიზნეს-პროცესი სრულად ავტომატიზებული",
        "დაკავშირება თქვენს CRM-თან, მესენჯერებთან, ელფოსტასთან და დოკუმენტებთან",
        "ადამიანის დადასტურება მგრძნობიარე ქმედებებისთვის",
        "მიღების ტესტი იწერება დაწყებამდე",
        "კოდი, პრომპტები და მონაცემები თქვენია",
      ],
      pilot: "30-დღიანი პილოტი ფიქსირებული მოცულობით. ინვოისი ელოდება წერილობითი ტესტის ჩაბარებას.",
      otherTitle: "მცირედით დაწყება ან მხარდაჭერა?",
      otherBody: "მზა აგენტი ერთი ვიწრო ამოცანისთვის - $199/თვე-დან, დაყენება შედის. მომუშავე აგენტების მონიტორინგი და გაუმჯობესება - $390/თვე-დან. AI-ით აწყობილი პროდუქტების გამართვა - $1,900-დან.",
      otherLink: "ყველა გადაწყვეტა",
    },
    faq: {
      label: "კითხვები",
      heading: "რას კითხულობენ მფლობელები პილოტამდე.",
      items: [
        {
          title: "რა ღირს აგენტი შეკვეთით?",
          body: "$1,900-დან ფიქსირებულად ერთ პროცესზე. უფასო აუდიტის შემდეგ იღებთ ფასის დიაპაზონს, საბოლოო ფასი კი დაწყებამდე ფიქსირდება.",
        },
        {
          title: "რამდენ ხანს გრძელდება?",
          body: "ფიქსირებული მოცულობის პილოტი 30 დღე გრძელდება, მიღების ტესტის ჩათვლით.",
        },
        {
          title: "რა მოხდება, თუ აგენტი ტესტს ვერ ჩააბარებს?",
          body: "ვასწორებთ და ტესტს თავიდან ვატარებთ. პილოტში, რომელმაც ტესტი ვერ ჩააბარა, არ იხდით.",
        },
        {
          title: "იმუშავებს ჩვენს ინსტრუმენტებთან?",
          body: "დიახ. ვაშენებთ იმაში, რასაც უკვე იყენებთ: CRM, მესენჯერები, ელფოსტა, Google Workspace, ცხრილები ან თქვენი API.",
        },
        {
          title: "ვის ეკუთვნის შედეგი?",
          body: "თქვენ - კოდი, პრომპტები, მონაცემები და დოკუმენტაცია.",
        },
        {
          title: "ვინ აკეთებს?",
          body: "დავით აკობიანი და Dali-ს გუნდი თბილისში. პირდაპირ ესაუბრებით მათ, ვინც სისტემას აშენებს.",
        },
      ],
    },
    final: {
      heading: "დაასახელეთ ერთი პროცესი, რომელიც გუნდის დროს ჭამს.",
      body: "უფასო 30-წუთიან აუდიტზე ვალაგებთ სამ პროცესს სარგებლის მიხედვით და გაძლევთ ფიქსირებულ ფასის დიაპაზონს.",
    },
  },
  arm: {
    cta: {
      whatsapp: "Գրեք WhatsApp-ով",
      telegram: "Telegram",
      demo: "Անվճար գործընթացների աուդիտ",
      note: "Պատասխանում ենք մեկ աշխատանքային օրվա ընթացքում։",
      prefill: "Բարև։ Ուզում եմ քննարկել AI գործակալ իմ բիզնեսի համար։",
    },
    problem: {
      label: "Ինչ ենք անում",
      heading: "Գործակալներ, որոնք իրենց վրա են վերցնում ամբողջ գործընթացը, ոչ միայն չատը։",
      items: [
        {
          title: "Հայտերի պատասխան և որակավորում",
          body: "Պատասխանում է WhatsApp-ում, Telegram-ում, Instagram-ում և էլփոստում վայրկյանների ընթացքում, տալիս ճիշտ հարցեր և նշանակում զանգ։",
        },
        {
          title: "Վաճառքի օգնական",
          body: "Գրում է follow-up-ներ, յուրաքանչյուր զրույցից հետո թարմացնում CRM-ը և նշում սառչող գործարքները։",
        },
        {
          title: "Հաճախորդների աջակցություն",
          body: "Ստանդարտ հարցերին պատասխանում է ձեր գիտելիքների բազայով, մնացածը փոխանցում մարդուն ամբողջական համատեքստով։",
        },
        {
          title: "Գիտելիքների օգնական",
          body: "Թիմը հարցնում է պարզ լեզվով և ստանում պատասխաններ ձեր փաստաթղթերից՝ աղբյուրի նշումով։",
        },
        {
          title: "Փաստաթղթեր և բեք-օֆիս",
          body: "Կարդում է հաշիվներ, պայմանագրեր և ձևեր, դուրս բերում տվյալները և մուտքագրում ճիշտ տեղում։",
        },
        {
          title: "Ձայնային գործակալ",
          body: "Պատասխանում է բաց թողնված զանգերին, ընդունում պատվերներ կամ գրանցումներ և ստեղծում առաջադրանք թիմի համար։",
        },
      ],
    },
    how: {
      label: "Ինչպես է աշխատում",
      heading: "Առաջին զանգից մինչև աշխատող գործակալ՝ երեք քայլով։",
      steps: [
        {
          title: "Անվճար աուդիտ",
          body: "30 րոպե այն մարդու հետ, ով կառուցում է համակարգը։ Դասավորում ենք երեք գործընթաց ըստ օգուտի և տալիս ֆիքսված գնային միջակայք։",
        },
        {
          title: "30-օրյա պիլոտ",
          body: "Կառուցում ենք գործակալը ձեր գործիքներում և գործարկում իրական տվյալների վրա։ Դուք տեսնում եք յուրաքանչյուր գործողություն և կանոն մինչև գործարկումը։",
        },
        {
          title: "Վճարում թեստից հետո",
          body: "Հաշիվը դուրս է գրվում միայն երբ բոլոր գրավոր պայմանները կատարված են։ Հետո ավելացնում ենք հաջորդ գործընթացը կամ համակարգը փոխանցում ձեր թիմին։",
        },
      ],
    },
    pricing: {
      label: "Գին",
      heading: "Ֆիքսված գին յուրաքանչյուր գործընթացի համար։",
      name: "AI գործակալ ձեր բիզնեսի համար",
      price: "$1,900-ից",
      priceNote: "Ֆիքսված գին գործընթացի համար",
      includes: [
        "Մեկ բիզնես գործընթաց՝ ամբողջությամբ ավտոմատացված",
        "Միացում ձեր CRM-ին, մեսենջերներին, էլփոստին և փաստաթղթերին",
        "Մարդու հաստատում զգայուն գործողությունների համար",
        "Ընդունման թեստը գրվում է մինչև մշակումը",
        "Կոդը, պրոմպտերը և տվյալները ձերն են",
      ],
      pilot: "30-օրյա պիլոտ ֆիքսված ծավալով։ Հաշիվը սպասում է, մինչև գրավոր թեստն անցնի։",
      otherTitle: "Սկսել փոքրից կամ պետք է աջակցություն։",
      otherBody: "Պատրաստի գործակալ մեկ նեղ խնդրի համար՝ $199/ամիս-ից, կարգավորումը ներառված է։ Աշխատող գործակալների մոնիտորինգ և բարելավում՝ $390/ամիս-ից։ AI-ով հավաքված արտադրանքի կարգավորում՝ $1,900-ից։",
      otherLink: "Բոլոր լուծումները",
    },
    faq: {
      label: "Հարցեր",
      heading: "Ինչ են հարցնում սեփականատերերը պիլոտից առաջ։",
      items: [
        {
          title: "Ինչ արժե պատվերով գործակալը։",
          body: "$1,900-ից ֆիքսված մեկ գործընթացի համար։ Անվճար աուդիտից հետո ստանում եք գնային միջակայք, իսկ վերջնական գինը ֆիքսվում է մինչև մեկնարկը։",
        },
        {
          title: "Որքան ժամանակ է տևում։",
          body: "Ֆիքսված ծավալով պիլոտը տևում է 30 օր՝ ներառյալ ընդունման թեստը։",
        },
        {
          title: "Ի՞նչ, եթե գործակալը թեստը չանցնի։",
          body: "Ուղղում ենք և թեստը կրկնում։ Չանցած պիլոտի համար դուք չեք վճարում։",
        },
        {
          title: "Կաշխատի՞ մեր գործիքների հետ։",
          body: "Այո։ Կառուցում ենք այն ամենում, ինչ արդեն օգտագործում եք՝ CRM, մեսենջերներ, էլփոստ, Google Workspace, աղյուսակներ կամ ձեր API-ները։",
        },
        {
          title: "Ում է պատկանում արդյունքը։",
          body: "Ձեզ՝ կոդը, պրոմպտերը, տվյալները և փաստաթղթերը։",
        },
        {
          title: "Ով է կառուցում։",
          body: "Դավիթ Հակոբյանը և Dali-ի թիմը Թբիլիսիում։ Դուք խոսում եք անմիջապես նրանց հետ, ովքեր կառուցում են համակարգը։",
        },
      ],
    },
    final: {
      heading: "Անվանեք մեկ գործընթաց, որը խլում է թիմի ժամանակը։",
      body: "Անվճար 30 րոպեանոց աուդիտում կդասավորենք երեք գործընթաց ըստ օգուտի և կտանք ֆիքսված գնային միջակայք։",
    },
  },
};
