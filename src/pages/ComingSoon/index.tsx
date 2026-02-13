const Index = () => {
    return (
        <main className="relative min-h-dvh overflow-hidden">
            {/* Ambient background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="-top-48 -left-48 absolute bg-destructive/15 blur-3xl rounded-full size-96" />
                <div className="-right-52 -bottom-52 absolute bg-accent/15 blur-3xl rounded-full size-112" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(129,37,175,0.10),transparent_55%)]" />
            </div>

            <div className="relative flex justify-center items-center mx-auto px-4 md:px-6 py-12 max-w-6xl min-h-dvh">
                <section className="w-full max-w-2xl">
                    {/* Header */}
                    <div className="flex justify-center items-center mb-6">
                        <span className="inline-flex items-center gap-2 bg-card shadow-sm px-3 py-1 border border-border rounded-full font-medium text-card-foreground text-xs">
                            <span className="bg-destructive rounded-full size-2 animate-pulse" />
                            Coming soon
                        </span>
                    </div>

                    {/* Card */}
                    <div className="bg-card/95 shadow-lg backdrop-blur p-4 sm:p-6 md:p-8 xl:p-10 border border-border rounded-xl text-card-foreground text-center">
                        <h1 className="font-semibold text-2xl md:text-3xl xl:text-4xl tracking-tight">
                            We’re building something{" "}
                            <span className="text-destructive">worth the wait</span>.
                        </h1>

                        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
                            Cupiddart is preparing a new experience designed to be faster, cleaner,
                            and more delightful. We’ll be live soon—thanks for your patience.
                        </p>

                        {/* Subtle divider */}
                        <div className="mx-auto mt-8 bg-border w-24 h-px" />

                        {/* Footer */}
                        <p className="mt-8 text-faint-foreground text-xs">
                            © {new Date().getFullYear()} Cupiddart. All rights reserved.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Index;
