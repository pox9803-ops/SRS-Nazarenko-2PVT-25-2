'use strict';
/* СРС 1.2 — Назаренко Роман, 2ПВТ-25-2 */

const categories = [
  { id: 'hw', title: 'Аппаратное обеспечение', range: [1, 12] },
  { id: 'sw', title: 'Программное обеспечение и ОС', range: [13, 22] },
  { id: 'os', title: 'Установка и настройка ОС', range: [23, 30] },
  { id: 'svc', title: 'Обслуживание, безопасность, диагностика', range: [31, 36] }
];

const MS = 'https://learn.microsoft.com/ru-ru/windows/';

/* Данные тем: id, title, desc, keys, details, img, media, tabs, src */
const topics = [
  { id: 1, title: 'Основные понятия аппаратного обеспечения. Устройства ПК',
    desc: 'Аппаратное обеспечение (hardware) — совокупность физических устройств компьютера. Устройства делятся на внутренние (процессор, память, накопители) и внешние, или периферийные (устройства ввода, вывода и хранения). Вместе они обеспечивают ввод, обработку, хранение и вывод информации.',
    keys: ['Hardware', 'Устройства ввода', 'Устройства вывода', 'Внутренние устройства', 'Периферия'],
    details: 'Устройства ввода: клавиатура, мышь, сканер, микрофон, веб-камера. Устройства вывода: монитор, принтер, колонки. Устройства хранения: HDD, SSD, флеш-накопители. Устройства связи: сетевая карта, Wi‑Fi/Bluetooth-адаптер.',
    img: ['pc-devices', 'Состав персонального компьютера'],
    src: ['Intel — компоненты ПК', 'https://www.intel.com/content/www/us/en/gaming/resources/pc-building-guide.html'] },
  { id: 2, title: 'Классификация компьютеров и их компонентов',
    desc: 'Компьютеры классифицируют по назначению, размеру и производительности: суперкомпьютеры, серверы, рабочие станции, персональные компьютеры, ноутбуки, планшеты, встраиваемые системы. Компоненты делят на базовые (обязательные для работы) и дополнительные.',
    keys: ['Суперкомпьютер', 'Сервер', 'Рабочая станция', 'Десктоп', 'Ноутбук', 'Встраиваемые системы'],
    details: 'Форм-факторы корпусов настольных ПК: Full Tower, Mid Tower, Mini Tower, SFF (Small Form Factor), моноблок. Форм-факторы материнских плат: E-ATX, ATX, Micro-ATX, Mini-ITX.',
    img: ['classification', 'Классификация компьютеров'],
    tabs: [['По размеру', 'Суперкомпьютеры → мейнфреймы → серверы → ПК → мобильные устройства → микроконтроллеры.'], ['По назначению', 'Универсальные, специализированные (игровые консоли, сетевые хранилища), встраиваемые (бытовая техника, авто).'], ['Компоненты', 'Базовые: CPU, материнская плата, ОЗУ, накопитель, БП. Дополнительные: дискретная видеокарта, звуковая карта, ТВ-тюнер.']],
    src: ['Wikipedia — Classes of computers', 'https://en.wikipedia.org/wiki/Classes_of_computers'] },
  { id: 3, title: 'Архитектура ПК: принципы фон Неймана',
    desc: 'Архитектура фон Неймана (1945) описывает компьютер как систему из арифметико-логического устройства, устройства управления, памяти и устройств ввода-вывода. Программа и данные хранятся в одной памяти, а команды выполняются последовательно.',
    keys: ['Двоичное кодирование', 'Программное управление', 'Однородность памяти', 'Адресность памяти', 'АЛУ', 'УУ'],
    details: '«Узкое место фон Неймана» — ограничение пропускной способности шины между процессором и памятью. Современные процессоры смягчают его кэш-памятью и раздельными кэшами команд и данных (элементы гарвардской архитектуры).',
    img: ['von-neumann', 'Схема архитектуры фон Неймана'],
    tabs: [['Принципы', '1) двоичное кодирование; 2) программное управление; 3) однородность памяти; 4) адресность; 5) последовательное выполнение команд.'], ['Блоки', 'АЛУ + УУ = процессор; ОЗУ; устройства ввода/вывода; системная шина.'], ['Гарвардская', 'В гарвардской архитектуре команды и данные хранятся в разных памятях — применяется в микроконтроллерах и кэшах L1.']],
    src: ['Britannica — von Neumann architecture', 'https://www.britannica.com/technology/von-Neumann-machine'] },
  { id: 4, title: 'Системный блок: состав и назначение устройств',
    desc: 'Системный блок — корпус, в котором размещены основные компоненты компьютера: материнская плата, процессор с кулером, оперативная память, накопители, видеокарта и блок питания. Корпус обеспечивает защиту, охлаждение и экранирование.',
    keys: ['Корпус', 'Материнская плата', 'CPU', 'RAM', 'Накопители', 'Видеокарта', 'БП'],
    details: 'При включении выполняется POST (Power-On Self-Test). Звуковые сигналы POST сообщают о неисправностях: например, один короткий сигнал — норма, повторяющиеся длинные — проблема с памятью (зависит от производителя BIOS).',
    img: ['system-unit', 'Состав системного блока'],
    audio: ['post-beep.wav', 'Звуковой сигнал POST (смоделирован)'],
    src: ['Microsoft — оборудование ПК', 'https://support.microsoft.com/ru-ru/windows'] },
  { id: 5, title: 'Материнская плата: назначение, структура, интерфейсы',
    desc: 'Материнская плата объединяет все компоненты ПК и обеспечивает обмен данными между ними. На ней расположены сокет процессора, слоты ОЗУ, слоты расширения PCIe, разъёмы M.2 и SATA, чипсет, микросхема BIOS/UEFI и разъёмы задней панели.',
    keys: ['Сокет', 'Чипсет', 'PCIe', 'M.2', 'SATA', 'VRM', 'Форм-фактор ATX'],
    details: 'Современные сокеты: AMD AM5 (LGA1718), Intel LGA1700 и LGA1851. VRM — цепи питания процессора, их качество влияет на стабильность под нагрузкой.',
    img: ['motherboard', 'Структура материнской платы'],
    tabs: [['Сокет и чипсет', 'Сокет определяет совместимый процессор; чипсет — количество линий, USB, SATA, поддержку разгона.'], ['Интерфейсы', 'PCIe 4.0/5.0, M.2 NVMe, SATA III (6 Гбит/с), USB 3.2/USB4, Ethernet, HDMI/DisplayPort.'], ['Форм-факторы', 'ATX 305×244 мм, Micro-ATX 244×244 мм, Mini-ITX 170×170 мм.']],
    src: ['ASUS — Motherboard guide', 'https://www.asus.com/support/'] },
  { id: 6, title: 'Процессор: характеристики и роль в вычислениях',
    desc: 'Центральный процессор (CPU) выполняет команды программ и управляет работой компьютера. Его производительность определяется архитектурой, количеством ядер и потоков, тактовой частотой, объёмом кэш-памяти и техпроцессом.',
    keys: ['Ядра', 'Потоки', 'Тактовая частота', 'Кэш L1/L2/L3', 'TDP', 'Техпроцесс', 'NPU'],
    details: 'Современные процессоры используют гибридную архитектуру (производительные P-ядра и энергоэффективные E-ядра у Intel), а также встроенные нейропроцессоры (NPU) для ИИ-задач.',
    img: ['cpu', 'Структура процессора'],
    table: [['Характеристика', 'Пример'], ['Ядра/потоки', '8/16'], ['Частота', '3.8–5.4 ГГц'], ['Кэш L3', '32 МБ'], ['TDP', '65–125 Вт']],
    src: ['AMD Ryzen processors', 'https://www.amd.com/en/products/processors/desktops/ryzen.html'] },
  { id: 7, title: 'Оперативная память и накопители данных (HDD, SSD, NVMe)',
    desc: 'Оперативная память (RAM) хранит данные выполняющихся программ и очищается при выключении. Накопители хранят данные постоянно: HDD — на магнитных пластинах, SSD — во флеш-памяти, NVMe SSD подключаются по шине PCIe и работают в разы быстрее SATA.',
    keys: ['DDR4', 'DDR5', 'Двухканальный режим', 'HDD', 'SATA SSD', 'NVMe', 'TBW'],
    details: 'Скорости: HDD ~150–250 МБ/с, SATA SSD ~550 МБ/с, NVMe PCIe 4.0 ~7000 МБ/с, PCIe 5.0 — до ~14 000 МБ/с. DDR5 работает на частотах 4800–8000 МТ/с.',
    img: ['memory', 'Иерархия памяти'],
    audio: ['hdd.wav', 'Звук работы жёсткого диска (смоделирован)'],
    tabs: [['HDD', 'Механика: пластины, головки, шпиндель 5400/7200 об/мин. Дёшево за ГБ, медленно, боится ударов.'], ['SSD', 'Флеш-память NAND, нет движущихся частей, быстро и тихо. Ресурс записи — TBW.'], ['NVMe', 'Протокол для SSD на шине PCIe, форм-фактор M.2 2280, низкие задержки.']],
    src: ['Samsung Semiconductor — SSD', 'https://semiconductor.samsung.com/consumer-storage/'] },
  { id: 8, title: 'Блок питания и периферийные устройства',
    desc: 'Блок питания (БП) преобразует переменное напряжение сети 220 В в постоянные напряжения +12 В, +5 В, +3,3 В для компонентов ПК. Важны мощность, КПД (сертификат 80 PLUS) и наличие защит. Периферийные устройства подключаются к ПК извне.',
    keys: ['Мощность, Вт', '80 PLUS', 'ATX 3.0', '12VHPWR', 'Модульность', 'Периферия'],
    details: 'Стандарт ATX 3.0/3.1 добавил разъём 12V-2x6 (12VHPWR) для мощных видеокарт до 600 Вт. Рекомендуется запас мощности 20–30% от пикового потребления.',
    img: ['psu', 'Линии напряжения блока питания'],
    src: ['80 PLUS — CLEAResult', 'https://www.clearesult.com/80plus/'] },
  { id: 9, title: 'Средства охлаждения и их обслуживание',
    desc: 'Компоненты ПК выделяют тепло, которое необходимо отводить. Используется воздушное охлаждение (радиатор с вентилятором), жидкостное (СЖО) и пассивное. Регулярное обслуживание включает очистку от пыли и замену термопасты.',
    keys: ['Кулер', 'Тепловые трубки', 'СЖО', 'Термопаста', 'Воздушный поток', 'PWM'],
    details: 'Правильный воздушный поток: забор холодного воздуха спереди/снизу, выброс сзади/сверху. Термопасту меняют раз в 2–3 года. Очистка — сжатым воздухом, с фиксацией лопастей вентилятора.',
    img: ['cooling', 'Схема воздушных потоков в корпусе'],
    tabs: [['Воздушное', 'Башенные кулеры и вентиляторы корпуса. Надёжно, недорого.'], ['Жидкостное', 'СЖО: помпа, радиатор, водоблок. Эффективно для мощных CPU.'], ['Обслуживание', 'Чистка пыли раз в 6 мес., замена термопасты раз в 2–3 года, контроль оборотов.']],
    src: ['Noctua — mounting & maintenance', 'https://noctua.at/en/support/faq'] },
  { id: 10, title: 'Жизненный цикл компьютера и его сопровождение',
    desc: 'Жизненный цикл ПК включает этапы: планирование и закупку, ввод в эксплуатацию, эксплуатацию с обслуживанием, модернизацию и вывод из эксплуатации с утилизацией. Сопровождение продлевает срок службы и снижает число отказов.',
    keys: ['Закупка', 'Внедрение', 'Эксплуатация', 'Модернизация', 'Утилизация', 'Инвентаризация'],
    details: 'Средний срок службы офисного ПК — 4–6 лет. При выводе из эксплуатации данные с накопителей уничтожаются безопасно (стирание или физическое уничтожение).',
    src: ['Microsoft — Windows lifecycle', 'https://learn.microsoft.com/lifecycle/'] },
  { id: 11, title: 'Сборка и разборка системного блока',
    desc: 'Сборка ПК выполняется в определённом порядке с соблюдением мер антистатической защиты. Обычно сначала на материнскую плату устанавливают процессор, кулер, память и M.2 SSD, затем плату ставят в корпус и подключают БП, видеокарту и кабели.',
    keys: ['Антистатика', 'Стойки', 'Кабель-менеджмент', 'Front panel', 'Порядок сборки'],
    details: 'Порядок: 1) CPU → 2) RAM → 3) M.2 → 4) кулер → 5) плата в корпус → 6) БП → 7) видеокарта → 8) кабели питания и передней панели → 9) первый запуск и вход в BIOS. Разборка — в обратном порядке при отключённом питании.',
    video: ['B24GOuNPlVo', 'Пошаговая инструкция по сборке ПК с нуля (YouTube)'],
    src: ['Intel — How to build a PC', 'https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html'] },
  { id: 12, title: 'Аппаратное обеспечение ПК: основные устройства и обслуживание',
    desc: 'Обслуживание аппаратной части включает профилактическую очистку, проверку соединений, контроль температур и состояния накопителей, своевременную замену изношенных компонентов. Профилактика дешевле ремонта.',
    keys: ['Профилактика', 'Диагностика', 'S.M.A.R.T.', 'Замена компонентов', 'Регламент'],
    details: 'Пример регламента: ежемесячно — проверка S.M.A.R.T. и температур; раз в полгода — очистка от пыли; раз в 2–3 года — замена термопасты; по необходимости — замена вентиляторов и батарейки CMOS (CR2032).',
    table: [['Операция', 'Периодичность'], ['Проверка S.M.A.R.T.', '1 раз в месяц'], ['Очистка от пыли', '1 раз в 6 мес.'], ['Замена термопасты', '2–3 года'], ['Батарейка CMOS', '3–5 лет']],
    src: ['Microsoft — Обслуживание ПК', 'https://support.microsoft.com/ru-ru/windows'] },
  { id: 13, title: 'Понятие программного обеспечения: системное и прикладное',
    desc: 'Программное обеспечение (ПО) — совокупность программ для работы компьютера. Системное ПО управляет ресурсами (ОС, драйверы, утилиты), прикладное решает задачи пользователя (офисные пакеты, браузеры, графические редакторы), инструментальное служит для разработки.',
    keys: ['Системное ПО', 'Прикладное ПО', 'Инструментальное ПО', 'Лицензия', 'Open Source'],
    details: 'Виды лицензий: проприетарные, бесплатные (freeware), условно-бесплатные (shareware), свободные (GPL, MIT).',
    img: ['software', 'Классификация программного обеспечения'],
    tabs: [['Системное', 'ОС Windows/Linux, драйверы, утилиты, оболочки.'], ['Прикладное', 'MS Office, LibreOffice, браузеры, Photoshop, 1С.'], ['Инструментальное', 'IDE (VS Code), компиляторы, отладчики, Git.']],
    src: ['GNU — Категории ПО', 'https://www.gnu.org/philosophy/categories.ru.html'] },
  { id: 14, title: 'Функции и роль операционной системы',
    desc: 'Операционная система — комплекс программ, управляющий ресурсами компьютера и обеспечивающий интерфейс между пользователем, программами и оборудованием. ОС управляет процессами, памятью, файлами, устройствами и безопасностью.',
    keys: ['Ядро', 'Процессы', 'Виртуальная память', 'Файловая система', 'Драйверы', 'GUI/CLI'],
    details: 'Популярные ОС: Windows 11, Linux (Ubuntu, Astra Linux), macOS, Android. Ядро работает в привилегированном режиме, приложения — в пользовательском.',
    img: ['os', 'Уровни операционной системы'],
    src: ['Microsoft Learn — Windows', MS] },
  { id: 15, title: 'Драйверы и служебные программы',
    desc: 'Драйвер — программа, позволяющая ОС взаимодействовать с конкретным устройством. Служебные программы (утилиты) выполняют вспомогательные задачи: обслуживание дисков, настройку, диагностику. Драйверы следует брать с сайтов производителей или через Центр обновления Windows.',
    keys: ['Драйвер', 'Диспетчер устройств', 'Подпись драйвера', 'Откат драйвера', 'Утилиты'],
    details: 'Диспетчер устройств: Win+X → «Диспетчер устройств». Жёлтый значок — устройство без драйвера или с ошибкой. Через свойства устройства можно обновить, откатить или удалить драйвер.',
    tabs: [['Установка', 'Сайт производителя, Windows Update, диск/утилита от вендора.'], ['Проблемы', 'Код ошибки 10/28/43 в Диспетчере устройств → переустановка или откат.'], ['Команды', 'pnputil /enum-drivers — список драйверов; driverquery — отчёт.']],
    src: ['Microsoft — обновление драйверов', 'https://support.microsoft.com/ru-ru/windows/обновление-драйверов-вручную-в-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6'] },
  { id: 16, title: 'Утилиты для диагностики компьютера',
    desc: 'Диагностические утилиты помогают выявить неисправности оборудования и ПО. Встроенные средства Windows: Монитор ресурсов, Средство диагностики памяти, sfc, chkdsk. Сторонние: CrystalDiskInfo, MemTest86, HWiNFO, AIDA64.',
    keys: ['sfc /scannow', 'chkdsk', 'mdsched', 'CrystalDiskInfo', 'MemTest86', 'HWiNFO'],
    details: 'DISM /Online /Cleanup-Image /RestoreHealth восстанавливает хранилище компонентов, после чего sfc /scannow проверяет системные файлы.',
    table: [['Утилита', 'Назначение'], ['sfc', 'Проверка системных файлов'], ['chkdsk', 'Проверка файловой системы'], ['mdsched', 'Тест ОЗУ'], ['CrystalDiskInfo', 'S.M.A.R.T. дисков']],
    src: ['Microsoft — SFC', 'https://support.microsoft.com/ru-ru/topic/использование-средства-проверки-системных-файлов-для-восстановления-отсутствующих-или-поврежденных-системных-файлов-79aa86cb-ca52-166a-92a3-966e85d4094e'] },
  { id: 17, title: 'Средства мониторинга температуры и производительности',
    desc: 'Мониторинг позволяет контролировать нагрузку и температуры компонентов, вовремя замечать перегрев и «узкие места». В Windows есть Диспетчер задач, Монитор ресурсов и Системный монитор (perfmon); сторонние — HWMonitor, HWiNFO, MSI Afterburner.',
    keys: ['Диспетчер задач', 'perfmon', 'HWiNFO', 'Троттлинг', 'Температура CPU/GPU'],
    details: 'Нормальная температура CPU под нагрузкой — до 80–85 °C; при превышении предельной (TjMax ~95–100 °C) включается троттлинг — снижение частоты.',
    tabs: [['Встроенные', 'Ctrl+Shift+Esc — Диспетчер задач; resmon — Монитор ресурсов; perfmon — счётчики.'], ['Сторонние', 'HWiNFO, HWMonitor, Core Temp, MSI Afterburner.'], ['Нормы', 'CPU в простое 30–50 °C, под нагрузкой до 85 °C; SSD до 70 °C.']],
    src: ['HWiNFO', 'https://www.hwinfo.com/'] },
  { id: 18, title: 'Антивирусные программы и средства защиты',
    desc: 'Антивирусы обнаруживают и удаляют вредоносное ПО с помощью сигнатурного и эвристического анализа, поведенческого мониторинга. В Windows 11 встроена «Безопасность Windows» (Microsoft Defender) с брандмауэром, защитой от эксплойтов и программ-вымогателей.',
    keys: ['Вирус', 'Троян', 'Ransomware', 'Сигнатуры', 'Эвристика', 'Брандмауэр', 'Defender'],
    details: 'Правила: обновлять ОС и антивирус, не запускать файлы из непроверенных источников, включить контролируемый доступ к папкам, использовать стандартную учётную запись для повседневной работы.',
    src: ['Microsoft — Безопасность Windows', 'https://support.microsoft.com/ru-ru/windows/безопасность-windows'] },
  { id: 19, title: 'Архиваторы и менеджеры файлов',
    desc: 'Архиваторы сжимают файлы для экономии места и удобной передачи (7-Zip, WinRAR, встроенная поддержка ZIP в Windows). Файловые менеджеры (Проводник, Total Commander, Far Manager) упрощают работу с файлами и папками.',
    keys: ['ZIP', '7z', 'RAR', 'Степень сжатия', 'Многотомный архив', 'Проводник'],
    details: 'Windows 11 (с 2023 г.) умеет открывать архивы RAR, 7z и TAR встроенными средствами. 7-Zip — бесплатный архиватор с открытым кодом и высокой степенью сжатия.',
    tabs: [['7-Zip', 'Бесплатный, формат 7z, AES-256 шифрование.'], ['WinRAR', 'Формат RAR, восстановление архивов.'], ['Файловые менеджеры', 'Проводник, Total Commander, Far Manager, Double Commander.']],
    src: ['7-Zip', 'https://www.7-zip.org/'] },
  { id: 20, title: 'Программы для резервного копирования',
    desc: 'Резервное копирование защищает данные от потери из-за сбоев, ошибок и вирусов. Бывает полным, инкрементным и дифференциальным. Средства: «История файлов», «Архивация и восстановление (Windows 7)», Veeam Agent, Macrium Reflect, облачные хранилища.',
    keys: ['Полное', 'Инкрементное', 'Дифференциальное', 'Правило 3-2-1', 'Образ системы'],
    details: 'Правило 3-2-1: три копии данных, на двух разных носителях, одна — вне офиса (например, в облаке).',
    img: ['backup', 'Правило резервного копирования 3-2-1'],
    src: ['Microsoft — История файлов', 'https://support.microsoft.com/ru-ru/windows/резервное-копирование-и-восстановление-с-помощью-истории-файлов'] },
  { id: 21, title: 'Средства оптимизации работы операционной системы',
    desc: 'Оптимизация повышает быстродействие ОС: отключение лишних программ автозагрузки, очистка диска, дефрагментация HDD (и TRIM для SSD), настройка схемы электропитания и визуальных эффектов, удаление ненужных программ.',
    keys: ['Автозагрузка', 'Очистка диска', 'Дефрагментация', 'TRIM', 'Схема электропитания', 'Контроль памяти'],
    details: 'Для SSD дефрагментация не нужна — Windows выполняет «Оптимизацию» (TRIM). «Контроль памяти» автоматически удаляет временные файлы.',
    src: ['Microsoft — советы по производительности', 'https://support.microsoft.com/ru-ru/windows/советы-по-повышению-производительности-компьютера-с-windows'] },
  { id: 22, title: 'Подготовка компьютера к установке операционной системы',
    desc: 'Перед установкой ОС проверяют совместимость оборудования, сохраняют резервную копию данных, готовят дистрибутив и загрузочный носитель, скачивают драйверы (особенно сетевые и контроллера дисков), настраивают BIOS/UEFI.',
    keys: ['Системные требования', 'TPM 2.0', 'Secure Boot', 'Резервная копия', 'Загрузочная флешка'],
    details: 'Требования Windows 11: 64-битный CPU из списка совместимых, 4 ГБ RAM, 64 ГБ диска, UEFI + Secure Boot, TPM 2.0, видеокарта с DirectX 12.',
    table: [['Компонент', 'Минимум для Windows 11'], ['Процессор', '1 ГГц, 2 ядра, 64 бит'], ['ОЗУ', '4 ГБ'], ['Накопитель', '64 ГБ'], ['Прошивка', 'UEFI, Secure Boot, TPM 2.0']],
    src: ['Microsoft — требования Windows 11', 'https://www.microsoft.com/ru-ru/windows/windows-11-specifications'] },
  { id: 23, title: 'Установка Windows: этапы и особенности',
    desc: 'Установка Windows включает загрузку с носителя, выбор языка и редакции, ввод ключа, разметку диска, копирование файлов и первоначальную настройку (OOBE): регион, сеть, учётная запись, параметры конфиденциальности.',
    keys: ['Чистая установка', 'Обновление', 'OOBE', 'Редакции Home/Pro', 'Активация'],
    details: 'Этапы: 1) загрузка с флешки; 2) язык; 3) ключ продукта; 4) выбор редакции; 5) «Выборочная установка»; 6) выбор раздела; 7) копирование и перезагрузки; 8) OOBE.',
    video: ['RFioi1y8FEg', 'Установка Windows 11 с флешки (YouTube)'],
    src: ['Microsoft — Загрузка Windows 11', 'https://www.microsoft.com/ru-ru/software-download/windows11'] },
  { id: 24, title: 'Установка и настройка ОС',
    desc: 'После установки ОС необходимо установить драйверы и обновления, настроить параметры системы, сеть, учётные записи, безопасность, установить необходимые прикладные программы и создать точку восстановления.',
    keys: ['Windows Update', 'Драйверы', 'Параметры', 'Персонализация', 'Прикладное ПО'],
    details: 'Удобно устанавливать программы через менеджер пакетов winget: winget install 7zip.7zip.',
    tabs: [['Шаг 1', 'Установка обновлений и драйверов.'], ['Шаг 2', 'Настройка параметров: язык, время, электропитание, конфиденциальность.'], ['Шаг 3', 'Установка ПО (winget), создание точки восстановления.']],
    src: ['Microsoft — winget', 'https://learn.microsoft.com/ru-ru/windows/package-manager/winget/'] },
  { id: 25, title: 'Настройка пользовательских учетных записей',
    desc: 'Учётные записи разграничивают доступ к системе. В Windows бывают локальные учётные записи и учётные записи Microsoft, с правами администратора или стандартного пользователя. Контроль учётных записей (UAC) запрашивает подтверждение для административных действий.',
    keys: ['Администратор', 'Стандартный пользователь', 'UAC', 'Учётная запись Microsoft', 'Локальная', 'Пароль/PIN'],
    details: 'Управление: Параметры → Учётные записи; lusrmgr.msc (Pro); команда net user. Рекомендуется работать под стандартной учётной записью.',
    src: ['Microsoft — управление учётными записями', 'https://support.microsoft.com/ru-ru/windows/создание-учетной-записи-локального-пользователя-или-администратора-в-windows'] },
  { id: 26, title: 'Управление автозагрузкой приложений',
    desc: 'Программы в автозагрузке запускаются вместе с Windows и замедляют старт системы. Управлять ими можно в Диспетчере задач (вкладка «Автозагрузка приложений»), в Параметрах → Приложения → Автозагрузка, а также через Планировщик заданий и реестр.',
    keys: ['Диспетчер задач', 'shell:startup', 'Run в реестре', 'Планировщик заданий', 'Autoruns'],
    details: 'Ключи реестра: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run и HKLM\\...\\Run. Утилита Sysinternals Autoruns показывает все точки автозапуска.',
    tabs: [['Диспетчер задач', 'Ctrl+Shift+Esc → «Автозагрузка приложений» → Отключить.'], ['Папка', 'Win+R → shell:startup.'], ['Autoruns', 'Полный список автозапуска, включая службы и драйверы.']],
    src: ['Sysinternals Autoruns', 'https://learn.microsoft.com/ru-ru/sysinternals/downloads/autoruns'] },
  { id: 27, title: 'Очистка системы от временных файлов и мусора',
    desc: 'Временные файлы, кэш обновлений и браузеров, содержимое корзины занимают место на диске. Для очистки используют «Очистку диска» (cleanmgr), «Рекомендации по очистке» и «Контроль памяти» в Параметрах.',
    keys: ['cleanmgr', '%TEMP%', 'Контроль памяти', 'Кэш браузера', 'Корзина', 'WinSxS'],
    details: 'Команды: cleanmgr /sageset:1 и cleanmgr /sagerun:1; Dism /Online /Cleanup-Image /StartComponentCleanup — очистка хранилища компонентов.',
    src: ['Microsoft — Очистка диска', 'https://support.microsoft.com/ru-ru/windows/очистка-диска-в-windows'] },
  { id: 28, title: 'Восстановление системы после сбоев',
    desc: 'При сбоях Windows используют среду восстановления (WinRE): восстановление при загрузке, откат к точке восстановления, удаление обновлений, командную строку, возврат компьютера в исходное состояние.',
    keys: ['WinRE', 'Восстановление при загрузке', 'Безопасный режим', 'bootrec', 'Вернуть ПК в исходное состояние'],
    details: 'Попасть в WinRE: Shift + «Перезагрузка», или после трёх неудачных загрузок подряд. Команды: bootrec /fixmbr, bootrec /rebuildbcd, bcdboot C:\\Windows.',
    tabs: [['WinRE', 'Поиск и устранение неисправностей → Дополнительные параметры.'], ['Безопасный режим', 'Загрузка с минимальным набором драйверов (F4).'], ['Сброс', 'Вернуть ПК в исходное состояние с сохранением или удалением файлов.']],
    src: ['Microsoft — параметры восстановления', 'https://support.microsoft.com/ru-ru/windows/параметры-восстановления-в-windows'] },
  { id: 29, title: 'Настройка сетевых параметров и подключения к интернету',
    desc: 'Для подключения к сети настраивают IP-адрес, маску подсети, шлюз и DNS — автоматически через DHCP или вручную. В Windows это делается в Параметрах → Сеть и Интернет; для диагностики используют ipconfig, ping, tracert, nslookup.',
    keys: ['IP-адрес', 'Маска', 'Шлюз', 'DNS', 'DHCP', 'Wi‑Fi', 'ipconfig'],
    details: 'Сброс сети: netsh winsock reset и netsh int ip reset, затем перезагрузка. ipconfig /flushdns очищает кэш DNS.',
    table: [['Команда', 'Назначение'], ['ipconfig /all', 'Параметры адаптеров'], ['ping 8.8.8.8', 'Проверка связи'], ['tracert', 'Маршрут до узла'], ['nslookup', 'Проверка DNS']],
    src: ['Microsoft — исправление проблем с сетью', 'https://support.microsoft.com/ru-ru/windows/устранение-проблем-с-сетевым-подключением-в-windows'] },
  { id: 30, title: 'Создание загрузочных носителей и работа с BIOS/UEFI',
    desc: 'Загрузочная флешка создаётся утилитой Media Creation Tool или Rufus. BIOS/UEFI — микропрограмма материнской платы, которая инициализирует оборудование и передаёт управление загрузчику ОС. UEFI поддерживает GPT, Secure Boot и графический интерфейс.',
    keys: ['Rufus', 'Media Creation Tool', 'BIOS', 'UEFI', 'Secure Boot', 'Boot Menu', 'CSM'],
    details: 'Вход в UEFI: Del/F2 при старте или Параметры → Восстановление → Особые варианты загрузки. Boot Menu: F8/F11/F12 (зависит от производителя).',
    img: ['bios', 'Процесс загрузки UEFI'],
    video: ['BCNKRVQZtmE', 'BIOS: знакомство и базовые настройки (YouTube)'],
    src: ['Rufus', 'https://rufus.ie/ru/'] },
  { id: 31, title: 'Разделение и форматирование жесткого диска',
    desc: 'Перед использованием диск размечают (MBR или GPT), создают разделы и форматируют их в файловую систему (NTFS, FAT32, exFAT). В Windows для этого служат «Управление дисками» (diskmgmt.msc) и утилита diskpart.',
    keys: ['MBR', 'GPT', 'Раздел', 'NTFS', 'exFAT', 'diskpart', 'Кластер'],
    details: 'MBR: до 4 основных разделов и до 2 ТБ. GPT: до 128 разделов, диски > 2 ТБ, нужен для UEFI. diskpart: list disk → select disk 1 → clean → convert gpt → create partition primary → format fs=ntfs quick.',
    img: ['partitions', 'Разметка диска MBR и GPT'],
    tabs: [['MBR', 'Старый стандарт, BIOS, ≤ 2 ТБ, 4 основных раздела.'], ['GPT', 'Современный, UEFI, до 128 разделов, резервная копия таблицы.'], ['Файловые системы', 'NTFS — системный диск; FAT32 — до 4 ГБ на файл; exFAT — флешки.']],
    src: ['Microsoft — diskpart', 'https://learn.microsoft.com/ru-ru/windows-server/administration/windows-commands/diskpart'] },
  { id: 32, title: 'Создание и восстановление точек восстановления системы',
    desc: 'Точка восстановления — снимок системных файлов, реестра и драйверов. Позволяет откатить систему после неудачной установки программы или драйвера, не затрагивая личные файлы. Настраивается в «Защите системы» (sysdm.cpl).',
    keys: ['Защита системы', 'rstrui', 'Теневые копии', 'Checkpoint-Computer', 'Откат'],
    details: 'Создать через PowerShell: Checkpoint-Computer -Description "До установки" -RestorePointType MODIFY_SETTINGS. Восстановить: rstrui.exe.',
    src: ['Microsoft — восстановление системы', 'https://support.microsoft.com/ru-ru/windows/использование-восстановления-системы'] },
  { id: 33, title: 'Контроль безопасности и резервное копирование данных',
    desc: 'Безопасность ПК обеспечивается комплексом мер: обновления, антивирус, брандмауэр, надёжные пароли и двухфакторная аутентификация, шифрование BitLocker, разграничение прав и регулярное резервное копирование.',
    keys: ['BitLocker', 'Брандмауэр', '2FA', 'Обновления', 'Шифрование', 'Принцип наименьших привилегий'],
    details: 'BitLocker использует TPM для хранения ключа; ключ восстановления следует сохранить в учётной записи Microsoft или распечатать.',
    tabs: [['Защита', 'Defender, брандмауэр, SmartScreen, обновления.'], ['Шифрование', 'BitLocker / Шифрование устройства.'], ['Резервирование', 'История файлов, образ системы, облако, правило 3-2-1.']],
    src: ['Microsoft — BitLocker', 'https://learn.microsoft.com/ru-ru/windows/security/operating-system-security/data-protection/bitlocker/'] },
  { id: 34, title: 'Работа с реестром и системными службами',
    desc: 'Реестр Windows — иерархическая база данных настроек ОС и программ (regedit). Службы — фоновые программы, запускаемые системой (services.msc). Неправильные изменения реестра и служб могут нарушить работу ОС, поэтому перед правкой делают резервную копию.',
    keys: ['regedit', 'HKLM', 'HKCU', 'services.msc', 'Тип запуска', 'sc.exe'],
    details: 'Корневые разделы: HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE, HKEY_USERS, HKEY_CURRENT_CONFIG. Типы запуска служб: автоматически, автоматически (отложенный), вручную, отключена.',
    table: [['Раздел', 'Содержимое'], ['HKCU', 'Настройки текущего пользователя'], ['HKLM', 'Настройки компьютера'], ['HKCR', 'Ассоциации файлов'], ['HKU', 'Профили всех пользователей']],
    src: ['Microsoft — реестр Windows', 'https://learn.microsoft.com/ru-ru/troubleshoot/windows-server/performance/windows-registry-advanced-users'] },
  { id: 35, title: 'Комплексное техническое обслуживание ПК',
    desc: 'Комплексное ТО объединяет аппаратное и программное обслуживание: очистку и проверку оборудования, диагностику накопителей и памяти, обновление ОС и драйверов, очистку системы, проверку на вирусы, резервное копирование и документирование работ.',
    keys: ['Регламент ТО', 'Чек-лист', 'Журнал работ', 'Профилактика', 'Диагностика'],
    details: 'Чек-лист ТО: 1) резервная копия; 2) обновления Windows и драйверов; 3) антивирусная проверка; 4) sfc/DISM; 5) S.M.A.R.T.; 6) очистка диска и автозагрузки; 7) чистка от пыли; 8) проверка температур; 9) запись в журнал.',
    tabs: [['Аппаратное', 'Чистка, термопаста, кабели, вентиляторы, S.M.A.R.T.'], ['Программное', 'Обновления, драйверы, очистка, антивирус, автозагрузка.'], ['Документирование', 'Журнал: дата, работы, выявленные проблемы, рекомендации.']],
    src: ['Microsoft — Windows Update', 'https://support.microsoft.com/ru-ru/windows/центр-обновления-windows-часто-задаваемые-вопросы'] },
  { id: 36, title: 'Контрольный урок по настройке ПО и работе с утилитами',
    desc: 'Итоговое занятие проверяет навыки установки и настройки ОС, работы с утилитами диагностики, оптимизации и резервного копирования. Ниже — мини-тест для самопроверки по ключевым темам курса.',
    keys: ['Самопроверка', 'Практика', 'Утилиты', 'Настройка ОС'],
    details: 'Практическое задание: подготовить загрузочную флешку, установить Windows в виртуальную машину, настроить учётные записи и сеть, создать точку восстановления, проверить систему sfc и очистить диск.',
    quiz: true,
    src: ['Microsoft Learn — Windows client', MS] }
];

const quiz = [
  { q: 'Какая команда проверяет целостность системных файлов?', a: ['chkdsk', 'sfc /scannow', 'ipconfig'], c: 1 },
  { q: 'Какой стиль разметки нужен для загрузки в режиме UEFI?', a: ['MBR', 'GPT', 'FAT32'], c: 1 },
  { q: 'Что из перечисленного — энергонезависимая память?', a: ['ОЗУ DDR5', 'Кэш L1', 'NVMe SSD'], c: 2 }
];

/* ===== Утилиты ===== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* недоступно */ } }
};
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* ===== Генерация меню ===== */
const renderNav = () => {
  const nav = $('#topicNav');
  nav.innerHTML = categories.map(({ id, title, range: [from, to] }) => `
    <div class="nav__group" data-cat="${id}">
      <h3 class="nav__title">${title}</h3>
      <ul class="nav__list">
        ${topics.filter((t) => t.id >= from && t.id <= to).map((t) =>
          `<li><a class="nav__link" href="#tema-${t.id}" data-id="${t.id}">${t.id}. ${esc(t.title)}</a></li>`).join('')}
      </ul>
    </div>`).join('');
};

/* ===== Генерация секций ===== */
const renderTopic = (t) => {
  const { id, title, desc, keys, details, img, audio, video, tabs, table, src } = t;
  const likes = store.get('likes', {});
  const parts = [
    `<h2 id="h-${id}" data-num="${id}">${esc(title)}</h2>`,
    `<p>${esc(desc)}</p>`,
    `<h3>Ключевые понятия</h3><ul class="topic__keys">${keys.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>`
  ];
  if (img) {
    parts.push(`<figure class="topic__figure"><img src="media/img/${img[0]}.svg" alt="${esc(img[1])}" data-modal="${esc(img[1])}" loading="lazy" width="640" height="360"><figcaption>Рис. ${id}. ${esc(img[1])}. Источник: схема автора.</figcaption></figure>`);
  }
  if (table) {
    const [head, ...rows] = table;
    parts.push(`<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
  }
  if (tabs) {
    parts.push(`<div class="tabs"><div class="tabs__list" role="tablist">${tabs.map(([name], i) =>
      `<button class="tabs__btn" type="button" role="tab" id="tab-${id}-${i}" aria-controls="panel-${id}-${i}" aria-selected="${i === 0}">${esc(name)}</button>`).join('')}</div>
      ${tabs.map(([, text], i) => `<div class="tabs__panel" role="tabpanel" id="panel-${id}-${i}" aria-labelledby="tab-${id}-${i}"${i ? ' hidden' : ''}>${esc(text)}</div>`).join('')}</div>`);
  }
  if (video) {
    parts.push(`<figure class="topic__media"><iframe src="https://www.youtube-nocookie.com/embed/${video[0]}" title="${esc(video[1])}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe><figcaption>Видео: ${esc(video[1])}. Источник: <a href="https://www.youtube.com/watch?v=${video[0]}" target="_blank" rel="noopener">YouTube</a></figcaption></figure>`);
  }
  if (audio) {
    parts.push(`<figure class="topic__media"><audio controls preload="none" src="media/audio/${audio[0]}"></audio><figcaption>Аудио: ${esc(audio[1])}. Источник: синтезировано автором.</figcaption></figure>`);
  }
  if (t.quiz) {
    parts.push(`<form class="quiz" id="quiz">${quiz.map(({ q, a }, qi) => `<fieldset><legend>${qi + 1}. ${esc(q)}</legend>${a.map((ans, ai) =>
      `<label><input type="radio" name="q${qi}" value="${ai}"> ${esc(ans)}</label><br>`).join('')}</fieldset>`).join('')}
      <button class="btn btn--small" type="submit">Проверить</button> <output id="quizResult"></output></form>`);
  }
  parts.push(`<div class="accordion"><button class="accordion__head" type="button" aria-expanded="false" aria-controls="acc-${id}">Подробнее</button><div class="accordion__body" id="acc-${id}"><p>${esc(details)}</p></div></div>`);
  parts.push(`<div class="topic__footer"><span>Источник: <a href="${src[1]}" target="_blank" rel="noopener">${esc(src[0])}</a></span>
    <button class="like${likes[id] ? ' like--on' : ''}" type="button" data-like="${id}" aria-pressed="${!!likes[id]}">♥ <span>${likes[id] ? 1 : 0}</span></button></div>`);
  return `<section class="topic" id="tema-${id}" aria-labelledby="h-${id}">${parts.join('')}</section>`;
};

const renderTopics = () => {
  $('#topics').innerHTML = categories.map(({ title, range: [from, to] }) =>
    `<h2 class="category-title">${title} (темы ${from}–${to})</h2>` +
    topics.filter((t) => t.id >= from && t.id <= to).map(renderTopic).join('')).join('');
};

/* ===== Тема ===== */
const initTheme = () => {
  const btn = $('#themeToggle');
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', theme === 'dark');
  };
  apply(store.get('theme', 'light'));
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    store.set('theme', next);
  });
};

/* ===== Мобильное меню ===== */
const initBurger = () => {
  const burger = $('#burger');
  const sidebar = $('#sidebar');
  const toggle = (open) => {
    sidebar.classList.toggle('sidebar--open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => toggle(!sidebar.classList.contains('sidebar--open')));
  sidebar.addEventListener('click', (e) => { if (e.target.matches('.nav__link')) toggle(false); });
};

/* ===== Поиск ===== */
const initSearch = () => {
  $('#search').addEventListener('input', ({ target }) => {
    const q = target.value.trim().toLowerCase();
    $$('.nav__link').forEach((link) => {
      const t = topics.find((x) => x.id === Number(link.dataset.id));
      const hay = `${t.title} ${t.keys.join(' ')}`.toLowerCase();
      link.parentElement.hidden = q !== '' && !hay.includes(q);
    });
    $$('.nav__group').forEach((g) => { g.hidden = $$('li:not([hidden])', g).length === 0; });
  });
};

/* ===== Активный пункт + появление секций ===== */
const initObservers = () => {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('topic--visible'); });
  }, { threshold: 0.05 });
  const active = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      $$('.nav__link').forEach((l) => {
        const on = l.getAttribute('href') === `#${target.id}`;
        l.classList.toggle('nav__link--active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('.topic').forEach((s) => { reveal.observe(s); active.observe(s); });
};

/* ===== Делегирование: аккордеон, табы, лайки, модалка ===== */
const initDelegation = () => {
  document.addEventListener('click', (e) => {
    const acc = e.target.closest('.accordion__head');
    if (acc) {
      const open = acc.getAttribute('aria-expanded') !== 'true';
      acc.setAttribute('aria-expanded', open);
      acc.nextElementSibling.classList.toggle('accordion__body--open', open);
    }
    const tab = e.target.closest('.tabs__btn');
    if (tab) {
      const box = tab.closest('.tabs');
      $$('.tabs__btn', box).forEach((b) => b.setAttribute('aria-selected', b === tab));
      $$('.tabs__panel', box).forEach((p) => { p.hidden = p.id !== tab.getAttribute('aria-controls'); });
    }
    const like = e.target.closest('[data-like]');
    if (like) {
      const likes = store.get('likes', {});
      const { like: id } = like.dataset;
      likes[id] = !likes[id];
      store.set('likes', likes);
      like.classList.toggle('like--on', likes[id]);
      like.setAttribute('aria-pressed', likes[id]);
      like.querySelector('span').textContent = likes[id] ? 1 : 0;
    }
    const img = e.target.closest('[data-modal]');
    if (img) openModal(img.getAttribute('src'), img.dataset.modal);
  });
};

/* ===== Модальное окно ===== */
let lastFocus = null;
const openModal = (src, title) => {
  lastFocus = document.activeElement;
  $('#modalImg').src = src;
  $('#modalImg').alt = title;
  $('#modalTitle').textContent = title;
  $('#modal').hidden = false;
  $('#modalClose').focus();
};
const closeModal = () => {
  $('#modal').hidden = true;
  if (lastFocus) lastFocus.focus();
};
const initModal = () => {
  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
};

/* ===== Слайдер ===== */
const initSlider = () => {
  const slides = topics.filter((t) => t.img);
  const track = $('#sliderTrack');
  const dots = $('#sliderDots');
  track.innerHTML = slides.map(({ id, img: [file, cap] }) =>
    `<figure class="slider__slide"><img src="media/img/${file}.svg" alt="${esc(cap)}" data-modal="${esc(cap)}" width="640" height="360"><figcaption>Тема ${id}: ${esc(cap)}</figcaption></figure>`).join('');
  dots.innerHTML = slides.map((_, i) => `<button class="slider__dot" type="button" aria-label="Слайд ${i + 1}"></button>`).join('');
  let index = 0;
  const go = (i) => {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    $$('.slider__dot', dots).forEach((d, di) => d.classList.toggle('slider__dot--active', di === index));
  };
  $('.slider__btn--prev').addEventListener('click', () => go(index - 1));
  $('.slider__btn--next').addEventListener('click', () => go(index + 1));
  $$('.slider__dot', dots).forEach((d, i) => d.addEventListener('click', () => go(i)));
  setInterval(() => go(index + 1), 6000);
  go(0);
};

/* ===== Прокрутка: прогресс и кнопка наверх ===== */
const initScroll = () => {
  const bar = $('#progressBar');
  const toTop = $('#toTop');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    toTop.classList.toggle('to-top--show', scrollY > 600);
  };
  addEventListener('scroll', onScroll, { passive: true });
  const up = () => scrollTo({ top: 0, behavior: 'smooth' });
  toTop.addEventListener('click', up);
  $('#footerTop').addEventListener('click', up);
  onScroll();
};

/* ===== Форма ===== */
const initForm = () => {
  const form = $('#feedbackForm');
  $('#fTopic').insertAdjacentHTML('beforeend', topics.map(({ id, title }) => `<option value="${id}">${id}. ${esc(title)}</option>`).join(''));
  const rules = {
    name: (v) => (v.length < 2 ? 'Введите имя (минимум 2 символа)' : ''),
    email: (v) => (!v ? 'Введите email' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Неверный формат email'),
    topic: (v) => (!v ? 'Выберите тему' : ''),
    message: (v) => (v.length < 10 ? 'Сообщение должно содержать минимум 10 символов' : '')
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    Object.entries(rules).forEach(([name, check]) => {
      const field = form.elements[name];
      const msg = check(field.value.trim());
      const err = $(`#${field.getAttribute('aria-describedby')}`);
      err.textContent = msg;
      field.closest('.form__field').classList.toggle('form__field--error', !!msg);
      field.setAttribute('aria-invalid', !!msg);
      if (msg) ok = false;
    });
    const success = $('#formSuccess');
    success.hidden = !ok;
    if (ok) {
      success.textContent = `Спасибо, ${form.elements.name.value.trim()}! Вопрос сохранён (без отправки на сервер).`;
      form.reset();
    }
  });
};

/* ===== Тест ===== */
const initQuiz = () => {
  const form = $('#quiz');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const score = quiz.reduce((sum, { c }, i) => sum + (form.elements[`q${i}`].value === String(c) ? 1 : 0), 0);
    $('#quizResult').textContent = `Результат: ${score} из ${quiz.length}`;
  });
};

/* ===== Счётчик посещений и дата ===== */
const initMeta = () => {
  const visits = store.get('visits', 0) + 1;
  store.set('visits', visits);
  const now = new Date(document.lastModified);
  $('#lastUpdated').textContent = `${now.toLocaleDateString('ru-RU')} · ваше посещение №${visits}`;
  $('#lastUpdated').setAttribute('datetime', now.toISOString());
  $('#year').textContent = new Date().getFullYear();
};

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderTopics();
  initTheme();
  initBurger();
  initSearch();
  initObservers();
  initDelegation();
  initModal();
  initSlider();
  initScroll();
  initForm();
  initQuiz();
  initMeta();
});
