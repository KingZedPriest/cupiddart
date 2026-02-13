const Index = () => {
    return (
        <div className="relative flex justify-center items-center px-4 md:px-5 xl:px-6 min-h-screen overflow-hidden">

            <div className="-top-40 -left-40 absolute bg-primary opacity-10 blur-3xl rounded-full size-125" />
            <div className="-right-40 -bottom-40 absolute bg-accent opacity-10 blur-3xl rounded-full size-100" />

            <div className="relative bg-card shadow-lg p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 border border-border rounded-lg w-full max-w-2xl text-card-foreground text-center">
                <div className="inline-block bg-secondary mb-6 px-4 py-1 rounded-full font-semibold text-[11px] text-secondary-foreground md:text-xs xl:text-sm">
                    🚀 Coming Soon
                </div>

                <h1 className="mb-6 font-bold text-3xl md:text-4xl xl:text-5xl leading-tight">
                    Something{" "}
                    <span className="text-destructive">Great</span>{" "}
                    is on the Way
                </h1>

                <p className="mx-auto max-w-xl text-muted-foreground text-sm md:text-base xl:text-lg leading-relaxed">
                    We’re currently working on building an amazing experience.
                    Stay tuned — we’ll be launching this feature very soon.
                </p>

                <div className="mt-12 text-[11px] text-faint-foreground md:text-xs xl:text-sm">
                    © {new Date().getFullYear()} Cupiddart. All rights reserved.
                </div>
            </div>
        </div>
    );
}

export default Index;