import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    IconClock,
    IconCalendar,
    IconHome,
    IconMapPin,
    IconPhone,
    IconMail,
    IconSun,
    IconSparkles,
    IconCheck,
    IconUsers,
    IconTrophy,
    IconWorld,
    IconBrandInstagram,
    IconBrandFacebook,
    IconX,
    IconZoomIn,
    IconRun,
    IconTrendingUp,
    IconStar,
    IconHeart,
} from "@tabler/icons-react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const BASE = import.meta.env.BASE_URL;
const AFTER_SCHOOL_FLYER = `${BASE}after-school-gymnastics.jpg`;

const MAPS_URL =
    "https://www.google.com/maps/place/Notre-Dame+des+Anges+Primary+School/@-1.9565098,30.1165394,724m/data=!3m1!1e3!4m6!3m5!1s0x19dca707371711d7:0x1e0a32fbe53778a3!8m2!3d-1.956495!4d30.1191044!16s%2Fg%2F1jkwl0txl";

const REMERA_CORNER_MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Remera+Corner+Building+Gisimenti+Kigali+Rwanda";

const PHONE_PRIMARY_DISPLAY = "0789 267 269";
const PHONE_PRIMARY_TEL = "+250789267269";
const PHONE_SECONDARY_DISPLAY = "0788 876 966";
const PHONE_SECONDARY_TEL = "+250788876966";
const EMAIL = "niyonoel@gmail.com";
const WEBSITE = "https://www.thechampions250.com";
const WEBSITE_DISPLAY = "www.thechampions250.com";

/** iOS-style spring — snappy, slight overshoot */
const spring = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.85 };

const stagger = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.06 },
    },
};

const itemUp = {
    hidden: { opacity: 0, y: 22, scale: 0.96 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: spring,
    },
};

type Slot = {
    day: string;
    title: string;
    time?: string;
    note?: string;
    sessions?: { group: string; time: string }[];
    icon: typeof IconHome;
};

const weekdaySlots: Slot[] = [
    {
        day: "Wednesday & Friday",
        title: "After School Group Classes (Ages 2–17)",
        note: "Remera Corner Building (2nd Floor), Gisimenti · 80,000 RWF / child / month",
        sessions: [
            { group: "Little Champions (2–6 years)", time: "14:30 – 15:30" },
            { group: "Gymnastics (6–17 years)", time: "15:30 – 17:30" },
        ],
        icon: IconCalendar,
    },
    {
        day: "Monday, Tuesday & Thursday",
        title: "Private Classes (Individual or Small Groups)",
        time: "By Appointment Only",
        note: "After school · All age groups (2–17 years) · Flexible scheduling",
        icon: IconUsers,
    },
];

const afterSchoolHighlights = [
    { label: "Improve gymnastics skills", icon: IconRun },
    { label: "Build confidence", icon: IconTrendingUp },
    { label: "Stay active & healthy", icon: IconHeart },
    { label: "Make friends", icon: IconStar },
];

const afterSchoolProgrammes = [
    {
        title: "Little Champions",
        ages: "2 – 6 years",
        tagline: "Play • Move • Learn • Grow",
        time: "14:30 – 15:30",
        days: "Wednesday & Friday",
        fee: "80,000 RWF",
        feeUnit: "per child per month",
        accent: "from-rose-500 to-pink-600",
        badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25",
        checkColor: "text-rose-600 dark:text-rose-400",
        features: [
            "Develop fundamental movement skills",
            "Build confidence and independence",
            "Fun and safe environment",
            "Parent participation for 2 – 3 years (recommended)",
            "A great foundation for all sports and physical activities",
        ],
    },
    {
        title: "Gymnastics",
        ages: "6 – 17 years",
        tagline: "Learn • Train • Progress • Excel",
        time: "15:30 – 17:30",
        days: "Wednesday & Friday",
        fee: "80,000 RWF",
        feeUnit: "per child per month",
        accent: "from-cerulean-blue-600 to-cerulean-blue-800",
        badge: "bg-cerulean-blue-500/15 text-cerulean-blue-800 dark:text-cerulean-blue-200 border-cerulean-blue-500/25",
        checkColor: "text-cerulean-blue-600 dark:text-bright-sun-300",
        features: [
            "Develop and refine gymnastics skills and techniques",
            "Improve strength, flexibility, balance and coordination",
            "Prepare for competitions or personal goals",
            "Build discipline, confidence and lifelong healthy habits",
            "Open to all levels: Beginners • Intermediate • Advanced",
        ],
    },
];

const groupOptionPoints = [
    "Structured classes with qualified coaches",
    "More time to practice and progress",
    "Open to all levels",
];

const privateOptionPoints = [
    "For all age groups (2 – 17 years)",
    "Individual or small group coaching",
    "Flexible scheduling based on availability",
    "Tailored to your child's needs and goals",
    "Ideal for skill development, extra practice or specific objectives",
];

const whyChoosePoints = [
    "More practice time",
    "Faster progress",
    "Build skills and confidence",
    "Open to all levels",
    "Flexible options for every child",
    "Safe and positive environment",
    "Coaches with experience",
];

const weekendSlots: Slot[] = [
    {
        day: "Saturday",
        title: "Morning training",
        time: "10:00 – 12:00",
        icon: IconSun,
    },
    {
        day: "Saturday",
        title: "Afternoon training",
        time: "15:00 – 17:00",
        icon: IconSun,
    },
    {
        day: "Sunday",
        title: "Morning training",
        time: "10:00 – 12:00",
        icon: IconSun,
    },
    {
        day: "Sunday",
        title: "Afternoon training",
        time: "15:00 – 17:00",
        icon: IconSun,
    },
];

const glassCard =
    "rounded-[1.75rem] border border-white/60 bg-white/55 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-cerulean-blue-900/55 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]";

/** Gentle continuous “breath” — subtle float + scale */
const breatheY = [0, -5, 0] as const;
const breatheScale = [1, 1.018, 1] as const;
const breatheTransition = (delay: number) => ({
    duration: 2.85,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
});

const Schedule = () => {
    const [flyerOpen, setFlyerOpen] = useState(false);

    useEffect(() => {
        if (!flyerOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setFlyerOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [flyerOpen]);

    return (
        <div className="relative z-0 min-h-screen overflow-x-hidden bg-[#e8eef5] bg-gradient-to-b from-gray-50/90 via-white to-white font-['Poppins'] transition-colors duration-500 dark:from-cerulean-blue-950 dark:via-cerulean-blue-900 dark:to-cerulean-blue-900">
            {/* Background Image */}
            <motion.div
                className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-15"
                style={{ backgroundImage: `url('${AFTER_SCHOOL_FLYER}')` }}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden
            />
            {/* Soft mesh — light: airy; dark: site cerulean blues */}
            <div
                className="pointer-events-none fixed inset-0 -z-10 opacity-90 dark:opacity-100"
                aria-hidden
            >
                <div className="absolute -left-1/4 top-0 h-[70vh] w-[90vw] rounded-full bg-gradient-to-br from-sky-200/80 via-bright-sun-200/50 to-transparent blur-3xl dark:from-cerulean-blue-800/35 dark:via-cerulean-blue-900/50 dark:to-cerulean-blue-950/80" />
                <div className="absolute -right-1/4 bottom-0 h-[60vh] w-[80vw] rounded-full bg-gradient-to-tl from-bright-sun-300/40 via-cerulean-blue-200/30 to-transparent blur-3xl dark:from-bright-sun-400/12 dark:via-cerulean-blue-800/25 dark:to-cerulean-blue-950/60" />
            </div>

            <Header />

            <main className="relative mx-auto max-w-lg px-4 pb-20 pt-24 sm:max-w-xl sm:px-5 md:max-w-3xl md:pt-28">
                <motion.header
                    initial={{ opacity: 0, y: 28, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={spring}
                    className="mb-10 text-center"
                >
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ ...spring, delay: 0.05 }}
                        className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-bright-sun-400/35 bg-bright-sun-400/15 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-bright-sun-800 shadow-sm backdrop-blur-md dark:border-bright-sun-300/25 dark:bg-bright-sun-400/10 dark:text-bright-sun-200"
                    >
                        <IconSparkles size={14} stroke={1.75} />
                        Programmes Updates · Karate &amp; Gymnastics
                    </motion.div>
                    <h1 className="text-3xl font-black tracking-tight text-cerulean-blue-950 dark:text-white sm:text-4xl md:text-[2.35rem]">
                        Session{" "}
                        <span className="bg-gradient-to-r from-bright-sun-500 to-amber-500 bg-clip-text text-transparent dark:from-bright-sun-300 dark:to-bright-sun-400">
                            availability
                        </span>
                    </h1>
                    <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-cerulean-blue-900/75 dark:text-gray-300 md:text-base">
                        Plan your week — our <strong className="font-bold text-cerulean-blue-950 dark:text-white">After School Gymnastics Programme</strong> on weekdays at Remera Corner Building (Gisimenti) and our usual weekend training at École Notre-Dame des Anges.
                    </p>
                </motion.header>

                {/* After School Gymnastics Programme Flyer & Details */}
                <motion.section
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring}
                    aria-labelledby="after-school-heading"
                    className={`${glassCard} mb-10 overflow-hidden p-5 sm:p-7`}
                >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <p className="inline-flex items-center gap-1.5 rounded-full border border-bright-sun-400/40 bg-bright-sun-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-bright-sun-800 dark:border-bright-sun-300/30 dark:bg-bright-sun-400/10 dark:text-bright-sun-200">
                                <IconSparkles size={13} stroke={1.75} />
                                All age groups welcome · 2 to 17 years
                            </p>
                            <h2
                                id="after-school-heading"
                                className="mt-3 text-2xl font-black uppercase italic tracking-tight text-cerulean-blue-950 dark:text-white sm:text-3xl"
                            >
                                After School{" "}
                                <span className="bg-gradient-to-r from-bright-sun-500 to-amber-500 bg-clip-text text-transparent dark:from-bright-sun-300 dark:to-bright-sun-400">
                                    Gymnastics Programme
                                </span>
                            </h2>
                            <p className="mt-1.5 text-sm font-semibold text-cerulean-blue-800/80 dark:text-gray-300">
                                More time to learn. More practice. Greater progress.
                            </p>
                        </div>
                    </div>

                    {/* 4 Highlights */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {afterSchoolHighlights.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-col items-center rounded-2xl border border-cerulean-blue-900/5 bg-white/70 px-3 py-3 text-center dark:border-white/10 dark:bg-white/5"
                            >
                                <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-bright-sun-300 to-amber-400 text-cerulean-blue-950 shadow-sm">
                                    <item.icon size={18} stroke={2} />
                                </span>
                                <span className="text-[11px] font-bold leading-snug text-cerulean-blue-950 dark:text-white">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Clickable Flyer Preview */}
                    <button
                        type="button"
                        onClick={() => setFlyerOpen(true)}
                        className="group relative mt-6 block w-full overflow-hidden rounded-2xl border border-cerulean-blue-200/70 bg-white/80 shadow-md transition-transform hover:scale-[1.01] dark:border-white/15 dark:bg-cerulean-blue-950/60"
                        aria-label="Open After School Gymnastics Programme flyer full screen"
                    >
                        <img
                            src={AFTER_SCHOOL_FLYER}
                            alt="The Champions Sports Academy — After School Gymnastics Programme flyer"
                            className="mx-auto max-h-[540px] w-full object-contain"
                            loading="eager"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-cerulean-blue-950/75 via-cerulean-blue-950/20 to-transparent py-4 opacity-95 transition-opacity group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-bright-sun-300 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-cerulean-blue-950 shadow">
                                <IconZoomIn size={15} stroke={2} />
                                Tap to view full flyer
                            </span>
                        </div>
                    </button>

                    {/* Programme Cards */}
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {afterSchoolProgrammes.map((prog) => (
                            <div
                                key={prog.title}
                                className="flex flex-col overflow-hidden rounded-2xl border border-cerulean-blue-900/10 bg-white/80 shadow-sm dark:border-white/10 dark:bg-cerulean-blue-950/50"
                            >
                                <div className={`bg-gradient-to-r ${prog.accent} px-4 py-3 text-white`}>
                                    <h3 className="text-base font-black uppercase tracking-tight sm:text-lg">
                                        {prog.title} ({prog.ages})
                                    </h3>
                                    <p className="text-xs font-semibold text-white/90">{prog.tagline}</p>
                                </div>
                                <div className="flex flex-1 flex-col p-4">
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="rounded-xl bg-cerulean-blue-900/5 p-3 dark:bg-white/5">
                                            <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-cerulean-blue-700 dark:text-bright-sun-300">
                                                <IconClock size={13} stroke={2} />
                                                Time
                                            </p>
                                            <p className="mt-1 text-sm font-black tabular-nums text-cerulean-blue-950 dark:text-white">
                                                {prog.time}
                                            </p>
                                            <p className="text-[11px] font-semibold text-cerulean-blue-800/80 dark:text-gray-300">
                                                {prog.days}
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-cerulean-blue-900/5 p-3 dark:bg-white/5">
                                            <p className="text-[10px] font-black uppercase tracking-wider text-cerulean-blue-700 dark:text-bright-sun-300">
                                                Fee
                                            </p>
                                            <p className="mt-1 text-sm font-black text-cerulean-blue-950 dark:text-white">
                                                {prog.fee}
                                            </p>
                                            <p className="text-[11px] font-semibold text-cerulean-blue-800/80 dark:text-gray-300">
                                                {prog.feeUnit}
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="mt-4 space-y-2 text-xs font-medium text-cerulean-blue-900/85 dark:text-gray-200 sm:text-sm">
                                        {prog.features.map((feat) => (
                                            <li key={feat} className="flex items-start gap-2">
                                                <IconCheck size={16} stroke={2.5} className={`mt-0.5 shrink-0 ${prog.checkColor}`} />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Programme Options */}
                    <div className="mt-6">
                        <p className="mb-3 px-1 text-[11px] font-black uppercase tracking-[0.24em] text-cerulean-blue-800/85 dark:text-bright-sun-300">
                            After School Programme Options
                        </p>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-2xl border border-rose-500/20 bg-rose-50/70 p-4 dark:border-rose-400/20 dark:bg-rose-950/20">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-black text-white">
                                        1
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-black uppercase tracking-tight text-cerulean-blue-950 dark:text-white">
                                            Wednesday &amp; Friday Group Classes
                                        </h3>
                                        <p className="text-[11px] font-semibold text-cerulean-blue-800/75 dark:text-gray-300">
                                            All age groups (2 – 17 years)
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-3 space-y-1.5 text-xs font-bold">
                                    <div className="flex items-center justify-between rounded-lg bg-rose-600 px-3 py-1.5 text-white">
                                        <span>Little Champions (2–6 yrs)</span>
                                        <span className="tabular-nums">14:30 – 15:30</span>
                                    </div>
                                    <div className="flex items-center justify-between rounded-lg bg-cerulean-blue-700 px-3 py-1.5 text-white">
                                        <span>Gymnastics (6–17 yrs)</span>
                                        <span className="tabular-nums">15:30 – 17:30</span>
                                    </div>
                                </div>
                                <ul className="mt-3 space-y-1.5 text-xs font-medium text-cerulean-blue-900/85 dark:text-gray-200">
                                    {groupOptionPoints.map((pt) => (
                                        <li key={pt} className="flex items-start gap-2">
                                            <IconCheck size={15} stroke={2.5} className="mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-col rounded-2xl border border-bright-sun-500/30 bg-bright-sun-50/70 p-4 dark:border-bright-sun-400/20 dark:bg-bright-sun-900/15">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-white">
                                        2
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-black uppercase tracking-tight text-cerulean-blue-950 dark:text-white">
                                            Private Classes (Individual or Small Groups)
                                        </h3>
                                        <p className="text-[11px] font-semibold text-cerulean-blue-800/75 dark:text-gray-300">
                                            Monday, Tuesday &amp; Thursday (after school)
                                        </p>
                                    </div>
                                </div>
                                <ul className="mt-3 flex-1 space-y-1.5 text-xs font-medium text-cerulean-blue-900/85 dark:text-gray-200">
                                    {privateOptionPoints.map((pt) => (
                                        <li key={pt} className="flex items-start gap-2">
                                            <IconCheck size={15} stroke={2.5} className="mt-0.5 shrink-0 text-amber-600 dark:text-bright-sun-300" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-3 rounded-lg bg-bright-sun-400 py-1.5 text-center text-[11px] font-black uppercase tracking-wider text-cerulean-blue-950">
                                    By Appointment Only
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Why Choose Us */}
                    <div className="mt-6 rounded-2xl bg-gradient-to-br from-cerulean-blue-900 to-cerulean-blue-950 p-5 text-white shadow-inner">
                        <div className="mb-3 flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bright-sun-400/20 text-bright-sun-300">
                                <IconTrophy size={20} stroke={1.85} />
                            </span>
                            <h3 className="text-sm font-black uppercase tracking-wide sm:text-base">
                                Why Choose Our After School Programme?
                            </h3>
                        </div>
                        <ul className="grid gap-2 text-xs font-medium text-white/90 sm:grid-cols-2 sm:text-sm">
                            {whyChoosePoints.map((pt) => (
                                <li key={pt} className="flex items-center gap-2">
                                    <IconCheck size={16} stroke={2.5} className="shrink-0 text-bright-sun-300" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.section>

                <motion.section
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    className="space-y-4"
                >
                    {weekdaySlots.length > 0 && (
                        <>
                            <motion.h2
                                variants={itemUp}
                                className="px-1 text-[11px] font-black uppercase tracking-[0.28em] text-cerulean-blue-800/80 dark:text-bright-sun-300/90"
                            >
                                Weekdays — After School Programme
                            </motion.h2>
                            {weekdaySlots.map((slot, i) => (
                                <motion.article key={slot.title} variants={itemUp} className="will-change-transform">
                                    <motion.div
                                        className={`${glassCard} p-5 sm:p-6`}
                                        animate={{ y: [...breatheY], scale: [...breatheScale] }}
                                        transition={breatheTransition(0.1 * i)}
                                        whileHover={{ scale: 1.02, y: -3 }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex min-w-0 flex-1 items-start gap-4">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bright-sun-400/90 to-bright-sun-600/80 text-white shadow-lg shadow-bright-sun-500/25 dark:from-bright-sun-400 dark:to-amber-600">
                                                    <slot.icon size={24} stroke={1.5} />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs font-black uppercase tracking-wider text-bright-sun-700 dark:text-bright-sun-300">
                                                        {slot.day}
                                                    </p>
                                                    <h3 className="mt-1 text-base font-bold text-cerulean-blue-950 dark:text-white sm:text-lg">
                                                        {slot.title}
                                                    </h3>
                                                    {slot.note && (
                                                        <p className="mt-1.5 text-xs font-semibold text-cerulean-blue-800/80 dark:text-gray-300 sm:text-sm">
                                                            {slot.note}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            {slot.time && (
                                                <div className="shrink-0 rounded-2xl bg-bright-sun-400/20 px-3 py-2 text-right dark:bg-bright-sun-400/15">
                                                    <IconClock size={16} className="mb-1 ml-auto text-bright-sun-700 dark:text-bright-sun-300" />
                                                    <p className="text-xs font-black uppercase tracking-wide text-cerulean-blue-950 dark:text-bright-sun-200">
                                                        {slot.time}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        {slot.sessions && (
                                            <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                                {slot.sessions.map((session) => (
                                                    <div
                                                        key={`${slot.day}-${session.group}`}
                                                        className="flex items-center justify-between gap-3 rounded-2xl bg-cerulean-blue-900/5 px-3 py-2.5 dark:bg-white/10"
                                                    >
                                                        <span className="text-xs font-black uppercase tracking-wide text-cerulean-blue-900/85 dark:text-gray-200">
                                                            {session.group}
                                                        </span>
                                                        <span className="shrink-0 text-sm font-black tabular-nums text-cerulean-blue-900 dark:text-white">
                                                            {session.time}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                </motion.article>
                            ))}
                        </>
                    )}

                    <motion.h2
                        variants={itemUp}
                        className="mt-8 px-1 text-[11px] font-black uppercase tracking-[0.28em] text-cerulean-blue-800/80 dark:text-bright-sun-300/90"
                    >
                        Weekend — group training
                    </motion.h2>
                    <motion.p
                        variants={itemUp}
                        className="px-1 text-sm font-medium leading-relaxed text-cerulean-blue-900/70 dark:text-gray-300"
                    >
                        Gymnastics children are organized into Ages 3–6 Active Start and Ages 7–17 Beginner, Intermediate, and Advanced levels for progressive skill development.
                    </motion.p>
                    {weekendSlots.map((slot, i) => (
                        <motion.article
                            key={`${slot.day}-${slot.title}-${i}`}
                            variants={itemUp}
                            className="will-change-transform"
                        >
                            <motion.div
                                className={`${glassCard} p-4 sm:p-5`}
                                animate={{ y: [...breatheY], scale: [...breatheScale] }}
                                transition={breatheTransition(0.12 * (i + 1))}
                                whileHover={{ scale: 1.025, y: -3 }}
                                whileTap={{ scale: 0.99 }}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-bright-sun-700 dark:text-bright-sun-300">
                                            {slot.day}
                                        </p>
                                        <h3 className="mt-0.5 text-base font-bold text-cerulean-blue-950 dark:text-white sm:text-lg">
                                            {slot.title}
                                        </h3>
                                    </div>
                                    {slot.time && (
                                        <div className="shrink-0 rounded-2xl bg-cerulean-blue-900/5 px-3 py-2 text-right dark:bg-white/10">
                                            <IconClock size={16} className="mb-1 ml-auto text-bright-sun-600 dark:text-bright-sun-400" />
                                            <p className="text-sm font-black tabular-nums text-cerulean-blue-900 dark:text-white">
                                                {slot.time}
                                            </p>
                                        </div>
                                    )}
                                </div>
                                {slot.sessions && (
                                    <div className="mt-4 grid gap-2">
                                        {slot.sessions.map((session) => (
                                            <div
                                                key={`${slot.day}-${session.group}`}
                                                className="flex items-center justify-between gap-3 rounded-2xl bg-cerulean-blue-900/5 px-3 py-2 dark:bg-white/10"
                                            >
                                                <span className="text-xs font-black uppercase tracking-wide text-cerulean-blue-900/80 dark:text-gray-200">
                                                    {session.group}
                                                </span>
                                                <span className="text-sm font-black tabular-nums text-cerulean-blue-900 dark:text-white">
                                                    {session.time}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        </motion.article>
                    ))}
                </motion.section>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={spring}
                    className="mt-10 space-y-4"
                >
                    {/* After School Venue */}
                    <motion.a
                        href={REMERA_CORNER_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${glassCard} flex items-center gap-4 p-5 transition-shadow hover:shadow-lg dark:hover:shadow-bright-sun-900/10 will-change-transform`}
                        animate={{ y: [...breatheY], scale: [...breatheScale] }}
                        transition={breatheTransition(0.4)}
                        whileHover={{ scale: 1.03, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bright-sun-400 to-amber-500 text-cerulean-blue-950 shadow-lg">
                            <IconMapPin size={28} stroke={1.5} />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                            <p className="text-[10px] font-black uppercase tracking-widest text-bright-sun-700 dark:text-bright-sun-300">
                                After School venue
                            </p>
                            <p className="mt-1 font-bold text-cerulean-blue-950 dark:text-white">
                                Remera Corner Building (2nd Floor)
                            </p>
                            <p className="mt-0.5 text-sm text-cerulean-blue-800/75 dark:text-gray-300">
                                Gisimenti, in front of Zaria Court Hotel, Kigali, Rwanda
                            </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-bright-sun-400/20 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-bright-sun-800 dark:text-bright-sun-200">
                            Maps
                        </span>
                    </motion.a>

                    {/* Weekend Venue */}
                    <motion.a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${glassCard} flex items-center gap-4 p-5 transition-shadow hover:shadow-lg dark:hover:shadow-bright-sun-900/10 will-change-transform`}
                        animate={{ y: [...breatheY], scale: [...breatheScale] }}
                        transition={breatheTransition(0.55)}
                        whileHover={{ scale: 1.03, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cerulean-blue-600 to-cerulean-blue-800 text-white shadow-lg">
                            <IconMapPin size={28} stroke={1.5} />
                        </div>
                        <div className="min-w-0 flex-1 text-left">
                            <p className="text-[10px] font-black uppercase tracking-widest text-bright-sun-700 dark:text-bright-sun-300">
                                Weekend venue
                            </p>
                            <p className="mt-1 font-bold text-cerulean-blue-950 dark:text-white">
                                Notre-Dame des Anges Primary School
                            </p>
                            <p className="mt-1 text-sm text-cerulean-blue-800/75 dark:text-gray-400">
                                Open in Google Maps
                            </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-bright-sun-400/20 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-bright-sun-800 dark:text-bright-sun-200">
                            Maps
                        </span>
                    </motion.a>

                    <motion.div
                        className={`${glassCard} overflow-hidden p-0 will-change-transform`}
                        animate={{ y: [...breatheY], scale: [...breatheScale] }}
                        transition={breatheTransition(0.75)}
                        whileHover={{ scale: 1.02, y: -3 }}
                        whileTap={{ scale: 0.99 }}
                    >
                        <div className="border-b border-white/40 bg-gradient-to-r from-bright-sun-400/20 to-transparent px-5 py-3 dark:border-white/10 dark:from-bright-sun-400/10">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cerulean-blue-900 dark:text-bright-sun-200">
                                Contact &amp; Follow Us — more information
                            </p>
                        </div>
                        <div className="grid gap-1 p-5 sm:grid-cols-2">
                            <a
                                href={`tel:${PHONE_PRIMARY_TEL}`}
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconPhone className="text-bright-sun-600 dark:text-bright-sun-400" size={20} />
                                <span className="font-bold text-cerulean-blue-950 dark:text-white">{PHONE_PRIMARY_DISPLAY}</span>
                            </a>
                            <a
                                href={`tel:${PHONE_SECONDARY_TEL}`}
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconPhone className="text-bright-sun-600 dark:text-bright-sun-400" size={20} />
                                <span className="font-bold text-cerulean-blue-950 dark:text-white">{PHONE_SECONDARY_DISPLAY}</span>
                            </a>
                            <a
                                href={`mailto:${EMAIL}`}
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconMail className="text-bright-sun-600 dark:text-bright-sun-400" size={20} />
                                <span className="break-all text-sm font-semibold text-cerulean-blue-900 dark:text-gray-200">{EMAIL}</span>
                            </a>
                            <a
                                href={WEBSITE}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconWorld className="text-bright-sun-600 dark:text-bright-sun-400" size={20} />
                                <span className="break-all text-sm font-semibold text-cerulean-blue-900 dark:text-gray-200">{WEBSITE_DISPLAY}</span>
                            </a>
                            <a
                                href="https://www.instagram.com/thechampions250.sport"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconBrandInstagram className="text-rose-600 dark:text-rose-400" size={20} />
                                <span className="text-sm font-semibold text-cerulean-blue-900 dark:text-gray-200">thechampions250.sport</span>
                            </a>
                            <a
                                href="https://www.facebook.com/RwandaGymnastics"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5"
                            >
                                <IconBrandFacebook className="text-blue-600 dark:text-blue-400" size={20} />
                                <span className="text-sm font-semibold text-cerulean-blue-900 dark:text-gray-200">RwandaGymnastics</span>
                            </a>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mt-10 text-center text-xs text-cerulean-blue-800/50 dark:text-gray-500"
                >
                    The Champions Sports Academy · We are the champions for life. · Schedule subject to confirmation
                </motion.p>
            </main>

            <Footer />

            {/* Full-screen flyer lightbox */}
            <AnimatePresence>
                {flyerOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
                        onClick={() => setFlyerOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-4xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setFlyerOpen(false)}
                                className="absolute -top-12 right-0 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                                aria-label="Close flyer preview"
                            >
                                <IconX size={18} stroke={2} />
                                Close
                            </button>
                            <img
                                src={AFTER_SCHOOL_FLYER}
                                alt="The Champions Sports Academy — After School Gymnastics Programme flyer"
                                className="mx-auto max-h-[85vh] w-auto rounded-2xl object-contain shadow-2xl"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Schedule;
