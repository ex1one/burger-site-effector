import { attachLogger } from "effector-logger";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

attachLogger();

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
