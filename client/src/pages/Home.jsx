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

import rvaLogo from
    "../assets/home/rva-logo.png";

// import heroStudents from
//     "../assets/home/rva-students.webp";


export default function Home() {
    return (
        <div className="min-h-screen bg-white text-slate-900">

            {/* Header */}
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8">

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <img
                            src={rvaLogo}
                            alt="Royal Vision Academy"
                            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
                        />

                        <div className="hidden sm:block">
                            <p className="text-lg font-bold leading-tight text-[#0b2f5b]">
                                Royal Vision Academy
                            </p>

                            <p className="text-xs text-slate-500">
                                Knowledge with Vision is Light
                            </p>
                        </div>
                    </Link>


                    <nav className="flex items-center gap-3 sm:gap-6">
                        <a
                            href="#about"
                            className="hidden text-sm font-medium text-slate-600 transition hover:text-[#0b2f5b] sm:inline"
                        >
                            About
                        </a>

                        <a
                            href="#contact"
                            className="hidden text-sm font-medium text-slate-600 transition hover:text-[#0b2f5b] sm:inline"
                        >
                            Contact
                        </a>

                        <Link
                            to="/login"
                            className="rounded-lg bg-[#f5a623] px-4 py-2.5 text-sm font-bold text-[#0b2f5b] transition hover:bg-[#e99a18]"
                        >
                            Portal Login
                        </Link>
                    </nav>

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
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2464a5]">
                                About RVA
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#0b2f5b] sm:text-3xl">
                                A foundation for learning
                            </h2>

                            <p className="mt-5 text-base leading-7 text-slate-600">
                                Royal Vision Academy provides three years
                                of pre-basic and nine years of basic
                                education. The school uses teaching,
                                research and innovation to build a strong
                                foundation for learners throughout their
                                educational journey.
                            </p>
                        </div>

                    </div>
                </section>


                {/* Education */}
                <section className="bg-[#f3f8fc]">
                    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 lg:px-8">

                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2464a5]">
                            Our Education
                        </p>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">

                            <div className="rounded-xl border border-slate-200 bg-white p-6">
                                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Pre-Basic
                                </p>

                                <p className="mt-2 text-3xl font-extrabold text-[#0b2f5b]">
                                    3 Years
                                </p>
                            </div>


                            <div className="rounded-xl border border-slate-200 bg-white p-6">
                                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                                    Basic Education
                                </p>

                                <p className="mt-2 text-3xl font-extrabold text-[#0b2f5b]">
                                    9 Years
                                </p>
                            </div>

                        </div>

                    </div>
                </section>


                {/* Portal */}
                <section className="bg-white">
                    <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">

                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#2464a5]">
                                RVA School Portal
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#0b2f5b] sm:text-3xl">
                                Access school services
                            </h2>

                            <p className="mt-3 max-w-xl leading-7 text-slate-600">
                                Access attendance, academic records and
                                other available school services.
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

            </main>


            {/* Footer */}
            <footer
                id="contact"
                className="bg-[#08294f] text-white"
            >
                <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

                    <div className="grid gap-8 md:grid-cols-2">

                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f5a623]">
                                Contact
                            </p>

                            <address className="mt-4 space-y-2 text-sm not-italic leading-6 text-slate-200">
                                <p>
                                    40, Road 301, Federal Housing Estate,
                                    <br />
                                    Gonin Gora, Kaduna.
                                </p>

                                <p>
                                    <a
                                        href="tel:+2348026691981"
                                        className="hover:text-white"
                                    >
                                        0802 669 1981
                                    </a>
                                </p>

                                <p>
                                    <a
                                        href="mailto:royalvisionacademia@hotmail.com"
                                        className="break-all hover:text-white"
                                    >
                                        royalvisionacademia@hotmail.com
                                    </a>
                                </p>
                            </address>
                        </div>


                        <div className="flex items-center gap-4 md:justify-end">
                            <img
                                src={rvaLogo}
                                alt=""
                                loading="lazy"
                                className="h-20 w-20 object-contain"
                            />

                            <div>
                                <p className="text-lg font-bold">
                                    Royal Vision Academy
                                </p>

                                <p className="mt-1 text-sm text-slate-300">
                                    Knowledge with Vision is Light
                                </p>
                            </div>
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