import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";

export default function AppLayout({
    children,
}) {
    return (
        <div>
            <Sidebar />

            <div>
                <Header />

                <main>
                    {children}
                </main>
            </div>
        </div>
    );
}
