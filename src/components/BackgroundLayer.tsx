// Stores
import { useEditorStore } from "@/stores/editor.store";

export type Background =
    | { type: "color"; value: string }
    | { type: "image"; assetUrl: string }
    | { type: "video"; assetUrl: string; loop: boolean };

type BackgroundLayerProps = {
    background?: Background;
    className?: string;
};

export default function BackgroundLayer(props: BackgroundLayerProps) {
    
    const storeBackground = useEditorStore((s) => s.layout.background);
    const background = props.background ?? storeBackground;

    switch (background.type) {
        case "color":
            return (
                <div
                    className={`fixed inset-0 ${props.className ?? ""}`.trim()}
                    style={{ background: background.value }}
                />
            );

        case "image":
            return (
                <img
                    src={background.assetUrl}
                    alt=""
                    className={`fixed inset-0 w-full h-dvh object-cover ${props.className ?? ""}`.trim()}
                    draggable={false}
                />
            );

        case "video":
            return (
                <video
                    src={background.assetUrl}
                    autoPlay
                    muted
                    loop={background.loop}
                    playsInline
                    className={`fixed inset-0 w-full h-dvh object-cover ${props.className ?? ""}`.trim()}
                />
            );

        default:
            return null;
    }
}
