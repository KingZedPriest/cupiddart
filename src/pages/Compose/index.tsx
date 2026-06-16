import { useEditorStore } from "@/stores/editor.store";
import BackgroundLayer from "../../components/BackgroundLayer";
import EditorCanvas from "./EditorCanvas";
import Header from "./Header";
import Preview from "./Preview/index";
import Select from "./Select";

const Index = () => {

    const preview = useEditorStore((s) => s.layout.preview);

    return preview ? (
        <Preview />
    ) : (
        <main className="p-2">
            <BackgroundLayer />
            <Header />
            <EditorCanvas />
            <Select />
        </main>
    );
};

export default Index;
