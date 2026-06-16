import { Link } from "@tanstack/react-router";

// Stores
import { useEditorStore } from "@/stores/editor.store";

// Icons
import { Eye, ArrowDown2, LoginCurve } from "iconsax-reactjs";

const Header = () => {

    const { layout, editPreview } = useEditorStore();
    const title = layout.title;

    const show = false;

    return (
        <main className="top-4 left-1/2 fixed px-4 w-full -translate-x-1/2" style={{ zIndex: 50 }}>
            <section className="sm:hidden flex gap-x-5 bg-white drop-shadow-lg mx-auto rounded-4xl w-fit">
                <div className="flex items-center gap-x-2 p-2">
                    <img src="/favicon.png" alt="favicon" className="size-6" />
                    {show && <ArrowDown2 className="size-4" />}
                    <p className="pr-2 font-medium text-[#4F4F4F] text-[11px]">
                        {title.trim() ? title : "Untitled"}
                    </p>
                </div>
                <div className="bg-[#E5E7E3] w-0.5" />
                <div className="flex items-center gap-x-2 p-1">
                    <button onClick={() => editPreview(!layout.preview)} className="place-content-center grid border border-[#E5E7E3] rounded-full size-8 text-black hover:text-destructive cursor-pointer">
                        <Eye className="size-4" variant="Bold" />
                    </button>
                    <Link to="/signin">
                        <button className="flex items-center gap-x-2 bg-destructive hover:bg-white px-3 py-2 border border-destructive rounded-full text-white hover:text-destructive duration-200 cursor-pointer shrink-0">
                            Sign In
                            <LoginCurve className="size-4" />
                        </button>
                    </Link>
                </div>
            </section>
            <main className="hidden sm:flex justify-between items-center">
                <section className="flex items-center gap-x-2 bg-white drop-shadow-lg p-2 rounded-4xl">
                    <img src="/favicon.png" alt="favicon" className="size-6" />
                    {show && <ArrowDown2 className="size-4" />}
                    <p className="pr-2 font-medium text-[#4F4F4F] text-xs xl:text-sm">
                        {title.trim() ? title : "Untitled"}
                    </p>
                </section>
                <section className="flex justify-between gap-x-5 bg-white drop-shadow-lg rounded-4xl font-semibold text-xs xl:text-sm text-accent-foreground">
                    <div className="p-1">
                        <button onClick={() => editPreview(!layout.preview)} className="flex items-center gap-x-2 bg-white px-3 py-2 border border-[#E8E8E8] rounded-full cursor-pointer">
                            Preview
                            <Eye className="size-4" />
                        </button>
                    </div>
                    <div className="bg-[#E5E7E3] w-0.5" />
                    <div className="p-1">
                        <Link to="/signin">
                            <button className="flex items-center gap-x-2 bg-destructive hover:bg-white px-3 py-2 border border-destructive rounded-full text-white hover:text-destructive duration-200 cursor-pointer shrink-0">
                                Sign In
                                <LoginCurve className="size-4" />
                            </button>
                        </Link>
                    </div>
                </section>
            </main>
        </main>
    );
}

export default Header;