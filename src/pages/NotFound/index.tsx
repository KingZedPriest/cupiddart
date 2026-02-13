import { Link } from "@tanstack/react-router";

export default function Index() {
    return (
        <main className="relative min-h-dvh overflow-hidden">
            {/* Ambient background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="-top-48 -left-48 absolute bg-destructive/15 blur-3xl rounded-full size-96" />
                <div className="-right-52 -bottom-52 absolute bg-accent/15 blur-3xl rounded-full size-112" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(129,37,175,0.10),transparent_55%)]" />
            </div>

            <div className="relative flex justify-center items-center mx-auto px-4 md:px-5 xl:px-6 py-12 max-w-6xl min-h-dvh">
                <section className="w-full max-w-lg text-center">
                    <div className="bg-card/95 shadow-lg backdrop-blur p-5 md:p-7 xl:p-9 border border-border rounded-xl text-card-foreground">
                        <p className="inline-flex items-center gap-2 bg-card shadow-sm mx-auto px-3 py-1 border border-border rounded-full font-medium text-card-foreground text-xs">
                            <span className="bg-destructive rounded-full size-2 animate-pulse" />
                            Error 404
                        </p>

                        <h1 className="mt-6 font-semibold text-2xl md:text-3xl xl:text-4xl tracking-tight">
                            Page not found
                        </h1>

                        <p className="mx-auto mt-3 max-w-md text-muted-foreground leading-relaxed">
                            The page you’re trying to reach doesn’t exist, or it may have been moved.
                            Check the URL, or use the options below.
                        </p>

                        <div className="mx-auto mt-8 bg-border w-24 h-px" />

                        <div className="flex sm:flex-row flex-col justify-center items-center gap-3 mt-8">
                            <Link to="/compose" className="inline-flex justify-center items-center bg-destructive hover:opacity-95 shadow-sm px-5 py-2.5 rounded-xl w-full sm:w-auto font-semibold text-destructive-foreground transition">
                                Compose New Email
                            </Link>

                            <button type="button" onClick={() => window.history.back()}
                                className="inline-flex justify-center items-center bg-card hover:bg-muted px-5 py-2.5 border border-border rounded-xl w-full sm:w-auto font-semibold text-card-foreground transition cursor-pointer">
                                Go back
                            </button>
                        </div>

                        <p className="mt-8 text-faint-foreground text-xs">
                            If you believe this is a mistake, try refreshing or returning later.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
