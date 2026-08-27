import AppLayout from "./AppLayout.jsx";

export default function ModulePage({
    title,
}) {
    return (
        <AppLayout>
            <section>
                <h2>
                    {title}
                </h2>

                <p>
                    This module is ready for
                    frontend implementation.
                </p>
            </section>
        </AppLayout>
    );
}
