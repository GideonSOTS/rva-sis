/**
 * Application Layout
 *
 * Provides the shared authenticated shell for RVA SIS.
 *
 * The layout keeps navigation lightweight and visually separated
 * from page content without overwhelming the Dashboard.
 */

import Sidebar from
    "./Sidebar.jsx";

import Header from
    "./Header.jsx";


// Wraps authenticated pages with the shared Sidebar and Header.
export default function AppLayout({
    children,
}) {
    return (
        <div className="min-h-screen bg-slate-200/70">
            <Sidebar />

            <div className="min-h-screen lg:pl-64">
                <Header />

                <div>
                    {children}
                </div>
            </div>
        </div>
    );
}
