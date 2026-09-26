/**
 * Royal Vision Academy Public Homepage
 *
 * Lightweight public-facing entry page for RVA.
 *
 * No external UI libraries, animation packages,
 * sliders or unnecessary dependencies are used.
 */

import {
    Link,
} from "react-router-dom";

import {
    useState,
} from "react";

import rvaLogo from
    "../assets/home/rva-logo.png";

// import heroStudents from
//     "../assets/home/rva-students.webp";


export default function Home() {
    const [
    menuOpen,
    setMenuOpen,
] = useState(false);

const upcomingEvents = [
    {
        id: 1,
        day: "21",
        month: "OCT",
        title: "Mathematics Quiz Competition",
        time: "11:00 AM",
    },
    {
        id: 2,
        day: "28",
        month: "OCT",
        title: "Open Day",
        time: "10:00 AM",
    },
   {
        id: 3,
        day: "11",
        month: "NOV",
        title: "Spelling Bee Competition",
        time: "12:30 PM",
    },
    
     {
        id: 4,
        day: "13",
        month: "NOV",
        title: "PTA Meeting",
        time: "12:30 PM",
    }
];

    return (
        <div className="min-h-screen bg-white text-slate-900">

            {/* Header */}
            <header className="border-b border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between py-3">

            {/* Brand */}
            <Link
                to="/"
                className="flex min-w-0 items-center gap-3"
            >
                <img
                    src={rvaLogo}
                    alt="Royal Vision Academy"
                    className="h-12 w-12 shrink-0 object-contain sm:h-16 sm:w-16"
                />

                <div className="min-w-0">
                    <p className="text-base font-bold leading-tight text-[#0b2f5b] sm:text-lg">
                        ROYAL VISION ACADEMY
                    </p>

                    <p className="text-xs text-slate-500 sm:block">
                        Knowledge with Vision is Light
                    </p>
                </div>
            </Link>


            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-6 md:flex">
                <a
                    href="#about"
                    className="text-sm font-medium text-slate-600 hover:text-[#0b2f5b]"
                >
                    About
                </a>

                <a
                    href="#programmes"
                    className="text-sm font-medium text-slate-600 hover:text-[#0b2f5b]"
                >
                    Programmes
                </a>

                <a
                    href="#events"
                    className="text-sm font-medium text-slate-600 hover:text-[#0b2f5b]"
                >
                    Events
                </a>

                <a
                    href="#newsletter"
                    className="text-sm font-medium text-slate-600 hover:text-[#0b2f5b]"
                >
                    Newsletter
                </a>

                <a
                    href="#contact"
                    className="text-sm font-medium text-slate-600 hover:text-[#0b2f5b]"
                >
                    Contact
                </a>

                <Link
                    to="/login"
                    className="rounded-lg bg-[#f5a623] px-4 py-2.5 text-sm font-bold text-[#0b2f5b] hover:bg-[#e99a18]"
                >
                    Portal Login
                </Link>
            </nav>


            {/* Mobile Menu Button */}
            <button
                type="button"
                onClick={() =>
                    setMenuOpen(
                        !menuOpen
                    )
                }
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#0b2f5b] md:hidden"
            >
                {menuOpen ? (
                    <span className="text-2xl leading-none">
                        ×
                    </span>
                ) : (
                    <span className="text-2xl leading-none">
                        ☰
                    </span>
                )}
            </button>

        </div>


        {/* Mobile Navigation */}
        {menuOpen && (
            <nav className="border-t border-slate-100 py-4 md:hidden">

                <div className="flex flex-col gap-1">

                    <a
                        href="#about"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        About
                    </a>

                    <a
                        href="#programmes"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Programmes
                    </a>

                    <a
                        href="#events"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Events
                    </a>

                    <a
                        href="#newsletter"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Newsletter
                    </a>

                    <a
                        href="#contact"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        Contact
                    </a>

                    <Link
                        to="/login"
                        onClick={() =>
                            setMenuOpen(false)
                        }
                        className="mt-2 rounded-lg bg-[#f5a623] px-4 py-3 text-center text-sm font-bold text-[#0b2f5b]"
                    >
                        Portal Login
                    </Link>

                </div>

            </nav>
        )}

    </div>
</header>


            <main>

                {/* Hero */}
                <section className="overflow-hidden bg-linear-to-br from-[#f5f9fd] via-white to-[#fff8e9]">
                    <div className="relative hidden min-h-[380px] items-center justify-center lg:flex">
    <div className="absolute h-72 w-72 rounded-full bg-[#f5a623]/15" />

    <div className="absolute h-52 w-52 translate-x-20 translate-y-16 rounded-full bg-[#2464a5]/10" />

    <div className="relative max-w-sm rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2464a5]">
            Royal Vision Academy
        </p>

        <p className="mt-4 text-3xl font-extrabold leading-tight text-[#0b2f5b]">
            Knowledge with Vision is Light
        </p>

        <div className="mt-6 h-1 w-16 rounded-full bg-[#f5a623]" />
    </div>
</div>
                </section>


                {/* About */}
                <section
                    id="about"
                    className="bg-white"
                >
                    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8 lg:py-18">

                        <div className="max-w-3xl">
                            <p className="text-sm font-bold uppercase tracking-[0.02em] text-[#2464a5]">
                                About Us
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#0b2f5b] sm:text-2xl">
                                Setting the learning foundation
                            </h2>

                            <p className="mt-5 text-base leading-7 text-slate-600">
                                RVA is a private school allgned with the Nigerian system of education. The school provides three years
                                of pre-basic and nine years of basic
                                education. We teach,
                                research and innovate child centered methods to build a strong
                                foundation for our learners at the basic level to excel throughout their
                                educational journey.
                            </p>
                        </div>

                    </div>
                </section>


                {/* Education */}
                <section className="bg-[#f3f8fc]">
                    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 lg:px-8">

                        <p className="text-sm font-bold uppercase tracking-[0.02em] text-[#2464a5]">
                            Our Services
                        </p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">

                            <div className="rounded-xl border border-slate-200 bg-white p-6">
                                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Pre-Basic
                                </p>

                                <p className="mt-2 text-2xl font-extrabold text-[#0b2f5b]">
                                    3 Years
                                </p>
                            </div>


                            <div className="rounded-xl border border-slate-200 bg-white p-6">
                                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Basic Education
                                </p>

                                <p className="mt-2 text-2xl font-extrabold text-[#0b2f5b]">
                                    9 Years
                                </p>
                            </div>

                        </div>

                    </div>
                </section>

{/* Upcoming Events */}
<section
    id="events"
    className="bg-white"
>
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
    {upcomingEvents.map(
        (event) => (
            <article
                key={event.id}
                className="flex items-center gap-5 py-5"
            >
                {/* Date */}
                <div className="w-14 shrink-0 text-center">
                    <p className="text-2xl font-extrabold leading-none text-[#0b2f5b]">
                        {event.day}
                    </p>

                    <p className="mt-1 text-xs font-bold tracking-wide text-[#2464a5]">
                        {event.month}
                    </p>
                </div>

                {/* Divider */}
                <div className="h-10 w-px shrink-0 bg-[#f5a623]" />

                {/* Event */}
                <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#0b2f5b]">
                        {event.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        {event.time}
                    </p>
                </div>
            </article>
        )
    )}
</div>
</section>

                {/* Portal */}
                <section className="bg-white">
                    <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">

                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.02em] text-[#2464a5]">
                                School Portal Services
                            </p>


                            <p className="mt-3 max-w-xl leading-7 text-slate-600">
                                Access services avilable to you.
                            </p>
                        </div>


                        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                            <Link
                                to="/login"
                                className="rounded-lg bg-[#f5a623] px-6 py-3 text-center text-sm font-bold text-[#0b2f5b] transition hover:bg-[#e99a18]"
                            >
                                Login to Portal
                            </Link>

                            <Link
                                to="/signup"
                                className="rounded-lg border border-[#0b2f5b] px-6 py-3 text-center text-sm font-semibold text-[#0b2f5b] transition hover:bg-[#0b2f5b] hover:text-white"
                            >
                                Parent Registration
                            </Link>
                        </div>

                    </div>
                </section>
{/* Newsletter */}
<section
    id="newsletter"
    className="bg-[#f3f8fc]"
>
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8">

        <div className="mb-7">
            <p className="text-sm font-bold uppercase tracking-[0.02em] text-[#2464a5]">
                From RVA
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#0b2f5b] sm:text-3xl">
                Newsletter
            </h2>
        </div>


        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">

            <div>
                <p className="text-sm font-semibold text-[#2464a5]">
                    July 2026
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#0b2f5b]">
                    RVA Newsletter
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                    School news, activities and important information
                    for parents.
                </p>
            </div>


            <a
                href="/newsletters/rva-july-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-lg border border-[#0b2f5b] px-5 py-3 text-sm font-semibold text-[#0b2f5b] hover:bg-[#0b2f5b] hover:text-white sm:mt-0"
            >
                Read Newsletter
            </a>

        </article>

    </div>
</section>

            </main>


            {/* Footer */}
            <footer
                id="contact"
                className="bg-[#08294f] text-white"
            >
                <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

                    <div className="grid gap-8 md:grid-cols-2">

                        <div>
                            <p className="text-sm font-bold Sentence case tracking-[0.11em] text-[#f5a623]">
                                Contact Us
                            </p>

                           <address className="mt-4 space-y-4 text-sm not-italic text-slate-200">

    {/* Location */}
    <div className="flex items-start gap-3">
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#f5a623]"
            aria-hidden="true"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
            />
            <circle
                cx="12"
                cy="9"
                r="2.5"
            />
        </svg>

        <p className="leading-6">
            40, Road 301, Federal Housing Estate,
            <br />
            Gonin Gora, Kaduna.
        </p>
    </div>


    {/* Phone */}
    <div className="flex items-center gap-3">
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5 shrink-0 text-[#f5a623]"
            aria-hidden="true"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2C10.3 21 3 13.7 3 6a2 2 0 0 1 2-2Z"
            />
        </svg>

        <a
            href="tel:+2348026691981"
            className="hover:text-white"
        >
            0802 669 1981
        </a>
    </div>


    {/* Email */}
    <div className="flex items-center gap-3">
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5 shrink-0 text-[#f5a623]"
            aria-hidden="true"
        >
            <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
            />

            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4 7 8 6 8-6"
            />
        </svg>

        <a
            href="mailto:royalvisionacademia@hotmail.com"
            className="break-all hover:text-white"
        >
            royalvisionacademia@hotmail.com
        </a>
    </div>

</address>
                        </div>

                    </div>


                    <div className="mt-8 border-t border-white/15 pt-5 text-xs text-slate-400">
                        © 2026 Royal Vision Academy. All rights reserved.
                    </div>

                </div>
            </footer>

        </div>
    );
}