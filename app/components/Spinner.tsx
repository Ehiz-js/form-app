import { Loader2 } from "lucide-react";

export default function Spinner() {
	return (
		<div className="fixed inset-0 flex items-center justify-center bg-white z-50">
			<Loader2 className="w-20 h-20 text-blue-600 animate-spin" />
		</div>
	);
}
