// Stores
import { useEditorStore } from "@/stores/editor.store";

type PaperProps = {
    paper?: string;
    className?: string;
};

const Paper = (props: PaperProps) => {

    const storePaper = useEditorStore((s) => s.layout.paper);
    const paper = props.paper ?? storePaper;

    if (!paper) return null;

    return (
        <img
            src={paper}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover ${props.className ?? ""}`.trim()}
            draggable={false}
        />
    );
};

export default Paper;
