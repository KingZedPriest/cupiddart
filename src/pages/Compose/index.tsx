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
		<main className="relative flex flex-col p-2 w-full h-dvh overflow-hidden">
			<BackgroundLayer />
			<Header />
			<div className="flex-1 min-h-0 flex flex-col items-center justify-center">
				<EditorCanvas />
			</div>
			<Select />
		</main>
	);
};

export default Index;
