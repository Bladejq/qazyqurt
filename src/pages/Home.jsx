import React, { useState, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { ProposalModal } from '../components/ProposalModal';
import { Gallery } from '../components/Gallery';
import backgroundVideo from '../assets/video.mp4';
import stemLabPhoto from '../assets/img/stem-lab.jpg';
import itLabPhoto from '../assets/img/it-lab.jpg';
import threeDLabPhoto from '../assets/img/3d-lab.png';
import EnglishTeacherPhoto from '../assets/img/EnglishTeacher.jpg';
import practicePhoto from '../assets/img/practice.png';
import infraStructurePhoto from '../assets/img/infrastructure.png';
import {
    BookOpen, Cpu, CheckCircle, Computer, GraduationCap,
    Globe, Image
} from 'lucide-react';

export const Home = () => {
    const [activeTab, setActiveTab] = useState('full');
    const [isProposalOpen, setIsProposalOpen] = useState(false);

    const aboutRef = useRef(null);
    const directionsRef = useRef(null);
    const roomsRef = useRef(null);
    const teamRef = useRef(null);
    const budgetRef = useRef(null);
    const galleryRef = useRef(null);

    const refs = {
        about: aboutRef,
        directions: directionsRef,
        rooms: roomsRef,
        team: teamRef,
        budget: budgetRef,
        gallery: galleryRef
    };

    const scrollToSection = (elementRef) => {
        if (elementRef && elementRef.current) {
            elementRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const directions = [
        {
            icon: <Cpu className="w-8 h-8 text-indigo-600" />,
            title: "STEM БІЛІМ БЕРУ",
            desc: "Инженерлік және ғылыми ойлауды дамыту",
            items: ["Робототехника", "Arduino", "3D модельдеу", "Математика / Физика", "Химия тәжірибелері"]
        },
        {
            icon: <Computer className="w-8 h-8 text-blue-600" />,
            title: "IT БАҒЫТЫ",
            desc: "Заманауи цифрлық мамандықтарға даيارлау",
            items: ["Python бағдарламалау", "Web-сайт жасау", "Графикалық дизайн", "Жасанды интеллект негіздері", "Киберқауіпсіздік"]
        },
        {
            icon: <GraduationCap className="w-8 h-8 text-amber-600" />,
            title: "ҰБТ ДАЙЫНДЫҒЫ",
            desc: "Сапалы дайындық пен апталық мониторинг",
            items: ["Математика & Физика", "Қазақстан тарихы", "Оқу сауаттылығы", "Химия & Биология", "Ағылшын тілі"]
        },
        {
            icon: <Globe className="w-8 h-8 text-emerald-600" />,
            title: "SAT ЖӘНЕ AҒЫЛШЫН",
            desc: "Халықаралық деңгейге шығу мүмкіндігі",
            items: ["SAT Math / Reading", "Academic English", "IELTS foundation", "Speaking club"]
        }
    ];

    const galleryItems = [
        {
            src: stemLabPhoto,
            tag: "STEM Зертханасы",
            title: "Робототехника және Arduino құрастыру",
            desc: "LEGO Education және microcontrollers-мен жұмыс процесі."
        },
        {
            src: itLabPhoto,
            tag: "Digital IT",
            title: "Заманауи Компьютерлік Класс",
            desc: "Python бағдарламалау, Web-дизайн және жасанды интеллект сабақтары."
        },
        {
            src: threeDLabPhoto,
            tag: "Инженерия",
            title: "3D Модельдеу және Прототиптеу",
            desc: "Оқушылардың инженерлік жобаларын 3D принтерде басып шығару."
        },
        {
            src: practicePhoto,
            tag: "Практика",
            title: "Топтық Зерттеу Жұмыстары",
            desc: "Командалық жұмыс, сыни ойлауды дамыту және хакатондарға дайындық."
        },
        {
            src: EnglishTeacherPhoto,
            tag: "SAT & IELTS",
            title: "Academic English & Speaking Zone",
            desc: "Шетелдік жоғары оқу орындарына дайындық форматы."
        },
        {
            src: infraStructurePhoto,
            tag: "Инфрақұрылым",
            title: "Өзіндік Дайындық Аймағы (Coworking)",
            desc: "Сабақтан тыс уақытта еркін интернет және кітапханалық ресурс орталығы."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-indigo-500 selection:text-white">
            <Navbar
                scrollToSection={scrollToSection}
                refs={refs}
                onOpenProposal={() => setIsProposalOpen(true)}
            />

            <header className="relative pt-24 pb-32 overflow-hidden bg-slate-950">

                <div className="absolute inset-0 w-full h-full object-cover z-0 overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover opacity-60 scale-105"
                    >
                        <source src={backgroundVideo} type="video/mp4" />
                        Сенің браузерің видео форматты қолдамайды.
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/20 to-slate-950/80" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
                    <div className="text-center max-w-4xl mx-auto">
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-slate-950/60 text-emerald-400 mb-6 uppercase tracking-wider backdrop-blur-md border border-white/10 shadow-lg">
                            Қазығұрт ауданы • Ауыл балаларына арналған
                        </span>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] mb-8 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                            QAZYQURT <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">STEM</span> CENTER
                        </h1>

                        <p className="text-lg sm:text-xl text-slate-100 mb-12 leading-relaxed max-w-3xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-medium">
                            1–11 сынып оқушыларына арналған заманауи қосымша білім беру орталығы. Ауыл мен қала арасындағы білім алшақтығын жоюға бағытталған инновациялық экожүйе.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button
                                onClick={() => setIsProposalOpen(true)}
                                className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all transform hover:-translate-y-0.5"
                            >
                                Мемлекеттік қолдау ұсынысы
                            </button>
                            <button
                                onClick={() => scrollToSection(directionsRef)}
                                className="px-10 py-4 bg-slate-950/40 text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/10 backdrop-blur-md transition-all transform hover:-translate-y-0.5"
                            >
                                Бағыттармен танысу
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <section ref={aboutRef} className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 lg:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:shadow-indigo-950/20 transition-all duration-500">
                        <div className="absolute right-0 bottom-0 opacity-5">
                            <BookOpen className="w-80 h-80 translate-x-16 translate-y-16" />
                        </div>
                        <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                            <CheckCircle className="text-emerald-400 w-7 h-7" /> Жобаның мақсаты
                        </h2>
                        <p className="text-indigo-100/90 text-lg leading-relaxed mb-8">
                            Қазығұрт ауданындағы ауыл мектептерінде білім алатын оқушыларға сапалы, заманауи және қолжетімді қосымша білім беру арқылы олардың білім деңгейін көтеру, IT және инженерлік бағыттарға қызығушылығын арттыру.
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-800">
                            <div>
                                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-200">300+</p>
                                <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider mt-2">Ауыл баласын қамту (1 жыл)</p>
                            </div>
                            <div>
                                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-200">1000+</p>
                                <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider mt-2">Оқушыны қамту (3 жыл)</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Жобаның өзектілігі</h2>
                        <p className="text-slate-500 mb-8 text-lg">Ауыл мен қала мектебі арасындағы алшақтықты шешу</p>
                        <div className="space-y-4">
                            {[
                                "IT және STEM бағыттарына қолжетімділіктің төмендігі",
                                "Ағылшын тілі мен цифрлық сауаттылық деңгейінің жеткілектісіздігі",
                                "ҰБТ нәтижелері бойынша бәсекеге қабілеттіліктің әлсіздігі",
                                "Халықаралық SAT және IELTS бағдарламаларына дайындық мүмкіндігінің жоқтығы",
                                "Ауылда бос уақытты тиімді өткізетін дамыту орталықтарының аздығы"
                            ].map((text, idx) => (
                                <div key={idx} className="flex gap-4 items-start bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all">
                                    <span className="flex-shrink-0 bg-rose-50 text-rose-600 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold">0{idx + 1}</span>
                                    <p className="text-slate-700 font-semibold text-base pt-0.5">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section ref={directionsRef} className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/60">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">Орталықтың негізгі бағыттары</h2>
                    <p className="text-slate-500 mt-3 text-lg">Балаларды заманауи және сұранысқа ие мамандықтарға баулу</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {directions.map((dir, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between">
                            <div>
                                <div className="p-4 bg-slate-50 rounded-2xl w-fit mb-6">{dir.icon}</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{dir.title}</h3>
                                <p className="text-sm text-slate-500 mb-6">{dir.desc}</p>
                                <ul className="space-y-3 border-t border-slate-100 pt-6">
                                    {dir.items.map((item, itemIdx) => (
                                        <li key={itemIdx} className="text-sm text-slate-600 flex items-center gap-2.5 font-medium">
                                            <span className="w-2 h-2 rounded-full bg-indigo-500" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section ref={roomsRef} className="py-24 bg-slate-950 text-white rounded-[3rem] mx-4 my-8">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="mb-16">
                        <h2 className="text-4xl font-black tracking-tight">Оқу кабинеттері мен инфрақұрылым</h2>
                        <p className="text-slate-400 mt-3 text-lg">Әрбір бөлме арнайы мақсатта соңғы технологиялармен жабдықталады</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                            <h3 className="text-xl font-bold text-indigo-400 mb-3">1. IT / Компьютерлік кабинет</h3>
                            <p className="text-sm text-slate-300 mb-6">Бағдарламалау, цифрлық сауаттылық және ЖИ негіздерін оқыту.</p>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Жабдықтар:</div>
                            <p className="text-sm text-slate-400 font-medium">20 Компьютер, Жоғары жылдамдықты интернет, Интерактивті тақта, Проектор.</p>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                            <h3 className="text-xl font-bold text-blue-400 mb-3">2. STEM / Робототехника</h3>
                            <p className="text-sm text-slate-300 mb-6">Инженерлік және ғылыми сыни ойлауды практикада дамыту.</p>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Жабдықтар:</div>
                            <p className="text-sm text-slate-400 font-medium">LEGO Education, Arduino жиынтықтары, 3D принтер, STEM үстелдері.</p>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                            <h3 className="text-xl font-bold text-amber-400 mb-3">3.  Математика және логика</h3>
                            <p className="text-sm text-slate-300 mb-6">ҰБТ, пәндік олимпиадалар және SAT Math емтихандарына даярлық.</p>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Жабдықтар:</div>
                            <p className="text-sm text-slate-400 font-medium">Interactive маркерлік тақта, Проекторлар, Формулалар мен теоремалар стендтері.</p>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                            <h3 className="text-xl font-bold text-emerald-400 mb-3">4. Ағылшын тілі және SAT</h3>
                            <p className="text-sm text-slate-300 mb-6">Тілді халықаралық Academic форматында, IELTS деңгейінде меңгеру.</p>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Жабдықтар:</div>
                            <p className="text-sm text-slate-400 font-medium">Лингафондық жүйелер, Аудио құрылғылар, Еркін сөйлесу аймағы.</p>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800">
                            <h3 className="text-xl font-bold text-purple-400 mb-3">5. ҰБТ дайындық бөлмелері</h3>
                            <p className="text-sm text-slate-300 mb-6">Тарих, физика, химия, биология және оқу сауаттылығы пәндері.</p>
                            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Жабдықтар:</div>
                            <p className="text-sm text-slate-400 font-medium">Пәндік көрнекі құралдар, Интерактивті онлайн тест платформалары.</p>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-900/40 flex flex-col justify-center">
                            <h3 className="text-lg font-bold text-white mb-3">Қосымша аймақтар:</h3>
                            <p className="text-xs text-indigo-300 mb-1.5 font-medium">• Коворкинг / өзіндік дайындық залы (Wi-Fi, Ноутбуктер)</p>
                            <p className="text-xs text-indigo-300 mb-1.5 font-medium">• Кітапхана және Resource Center (ҰБТ, SAT кітаптары)</p>
                            <p className="text-xs text-indigo-300 font-medium">• Конференция және семинар залы (Хакатондар мен TED кездесулер)</p>
                        </div>
                    </div>
                </div>
            </section>

            <section ref={teamRef} className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Кадрлық жоспар және оқушы саны</h2>
                        <p className="text-slate-500 mt-3 mb-8 text-lg">Бірінші кезеңде 300–350 оқушыны қамтитын кәсіби ұжым құрамы әзірленді.</p>

                        <div className="bg-indigo-50/60 p-6 rounded-2xl border border-indigo-100/80 space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-700">Мұғалімдер саны:</span>
                                <span className="font-bold text-indigo-600 bg-white px-4 py-1.5 rounded-xl border border-indigo-100 shadow-sm">13 маман</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-700">Әкімшілік құрам:</span>
                                <span className="font-bold text-indigo-600 bg-white px-4 py-1.5 rounded-xl border border-indigo-100 shadow-sm">6 қызметкер</span>
                            </div>
                            <div className="pt-4 border-t border-indigo-200 flex justify-between items-center font-black text-slate-900">
                                <span>Жалпы қызметкерлер:</span>
                                <span className="text-xl text-indigo-700">22 адам</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-200/70 overflow-hidden shadow-sm">
                        <div className="p-6 bg-slate-50 border-b border-slate-200 font-bold text-slate-800 text-base">
                            1-кезеңдегі оқушы санының бағыттар бойынша бөлінісі
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-100/60 text-xs font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200">
                                        <th className="p-5">Оқыту бағыттары</th>
                                        <th className="p-5 text-right">Жоспарланған оқушы саны</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                                    <tr>
                                        <td className="p-5">IT және бағдарламалау (Python, Web, AI)</td>
                                        <td className="p-5 text-right font-bold text-slate-900">80 оқушы</td>
                                    </tr>
                                    <tr>
                                        <td className="p-5">STEM және робототехника (Arduino, 3D)</td>
                                        <td className="p-5 text-right font-bold text-slate-900">60 оқушы</td>
                                    </tr>
                                    <tr>
                                        <td className="p-5">ҰБТ мемлекеттік емтихандарына дайындық</td>
                                        <td className="p-5 text-right font-bold text-slate-900">120 оқушы</td>
                                    </tr>
                                    <tr>
                                        <td className="p-5">Ағылшын тілі / SAT халықаралық дайындық</td>
                                        <td className="p-5 text-right font-bold text-slate-900">40 оқушы</td>
                                    </tr>
                                    <tr className="bg-indigo-50/40 font-bold text-indigo-950">
                                        <td className="p-5">Жалпы қамтылатын көрсеткіш:</td>
                                        <td className="p-5 text-right text-lg font-black text-indigo-600">350 оқушы</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <section ref={budgetRef} className="py-24 bg-slate-100 rounded-[3rem] mx-4 my-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Жобаның қаржылық сметасы</h2>
                        <p className="text-slate-500 mt-3 text-lg">2026 жылғы нарықтық орташа бағамен жасалған болжамды есеп</p>

                        <div className="inline-flex p-1.5 bg-slate-200/80 rounded-2xl mt-8 border border-slate-300/40">
                            <button
                                onClick={() => setActiveTab('full')}
                                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'full' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:text-slate-900'}`}
                            >
                                Толық нұсқасы (60-65 млн ₸)
                            </button>
                            <button
                                onClick={() => setActiveTab('minimal')}
                                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'minimal' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:text-slate-900'}`}
                            >
                                Минималды нұсқа
                            </button>
                        </div>
                    </div>

                    {activeTab === 'full' ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200/60">
                                <div className="font-bold text-slate-900 mb-2">IT Кабинет</div>
                                <div className="text-3xl font-black text-indigo-600 mb-4">≈ 10 000 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">20 компьютер, интерактивті тақта, жиһаз, кондиционер және желі жүргізу жұмыстары.</p>
                            </div>
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200/60">
                                <div className="font-bold text-slate-900 mb-2">STEM & Робототехника</div>
                                <div className="text-3xl font-black text-indigo-600 mb-4">≈ 14 000 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">LEGO & Arduino жиынтықтары, 3D принтер, 10 қосымша ноутбук және арнайы зертхана үстелдері.</p>
                            </div>
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200/60">
                                <div className="font-bold text-slate-900 mb-2">Математика & Логика</div>
                                <div className="text-3xl font-black text-indigo-600 mb-4">≈ 2 800 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Интерактивті тақта, проектор, эргономикалық парталар мен орындықтар жиынтығы.</p>
                            </div>
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200/60">
                                <div className="font-bold text-slate-900 mb-2">Ағылшын тілі & SAT</div>
                                <div className="text-3xl font-black text-indigo-600 mb-4">≈ 8 000 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Лингафондық арнайы жүйе, 10 компьютер, Speaking zone жұмсақ жиһаздары мен проекторлар.</p>
                            </div>
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200/60">
                                <div className="font-bold text-slate-900 mb-2">ҰБТ Кабинеттері (5 дана)</div>
                                <div className="text-3xl font-black text-indigo-600 mb-4">≈ 14 000 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Тарих, биология, химия, физика бөлмелеріне интерактивті жабдықтар мен көрнекіліктер.</p>
                            </div>
                            <div className="p-8 rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-50/50 to-slate-50">
                                <div className="font-bold text-slate-900 mb-2">Қосымша инфрақұрылым</div>
                                <div className="text-3xl font-black text-slate-800 mb-4">≈ 12 500 000 ₸</div>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">Күрделі жөндеу, жалпы коворкинг мебельдері, кітаптар қоры, бейнебақылау және Wi-Fi желісі.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded-[2.5rem] border border-slate-200/60 shadow-md">
                            <h3 className="text-2xl font-black text-slate-900 mb-4 text-center">Пилоттық модель</h3>
                            <p className="text-sm text-slate-500 text-center mb-8 font-medium">Бюджет шектеулі болған жағдайда ең маңызды 4 бағыт бойынша іске қосу сметасы:</p>
                            <div className="space-y-4">
                                <div className="flex justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"><span className="font-semibold text-slate-700">IT Кабинеті (ықшамдалған)</span> <span className="font-bold text-indigo-600">5 млн ₸</span></div>
                                <div className="flex justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"><span className="font-semibold text-slate-700">STEM Кабинеті (негізгі құралдар)</span> <span className="font-bold text-indigo-600">6 млн ₸</span></div>
                                <div className="flex justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"><span className="font-semibold text-slate-700">ҰБТ дайындық бөлмесі</span> <span className="font-bold text-indigo-600">3 млн ₸</span></div>
                                <div className="flex justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"><span className="font-semibold text-slate-700">Ағылшын тілі бөлмесі</span> <span className="font-bold text-indigo-600">3 млн ₸</span></div>
                                <div className="pt-6 border-t border-slate-200 flex justify-between font-black text-xl text-slate-900">
                                    <span>БАРЛЫҒЫ БАСТАПҚЫ БЮДЖЕТ:</span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">≈ 17 МЛН ₸</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section ref={galleryRef} className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl font-black text-slate-900 flex items-center justify-center gap-3 tracking-tight">
                            <Image className="w-9 h-9 text-indigo-600" /> Орталық визуализациясы
                        </h2>
                        <p className="text-slate-500 mt-3 text-lg">
                            Қазығұрт STEM орталығында қолданылатын құралдар мен болашақ оқу кабинеттерінің Bento Grid үлгілері
                        </p>
                    </div>
                    <Gallery items={galleryItems} />
                </div>
                
            </section>
            

            <ProposalModal
                isOpen={isProposalOpen}
                onClose={() => setIsProposalOpen(false)}
            />

            <footer className="bg-slate-950 text-slate-400 py-12 text-center text-sm border-t border-slate-900">
                <p>© 2026 QAZYQURT STEM EDUCATION CENTER. Барлық құқықтар қорғалған.</p>
                <p className="mt-2 text-slate-600 font-medium">Ауыл мектептеріне арналған инновациялық білім беру платформасы</p>
                <p className="mt-2 text-slate-600 font-small">Email: suranovanurila1@gmail.com <br/> Телефон номер: +7 705 692 7222</p>
                <p className="mt-2 text-slate-600 font-small">Web-әзірлеуші: Шерхан Нурназ <br/> Дизайнер: Адамбаев Мади, Нурмаганбет Аян <br/> Контент-менеджер: Нурсултан Куаныш</p>
            </footer>
        </div>
    );
};
