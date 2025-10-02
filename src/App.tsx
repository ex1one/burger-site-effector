import { useUnit } from "effector-react";
import { $counter, decremented, incremented } from "./counter";

export const App = () => {
	const [counter, onIncremented, onDecremented] = useUnit([
		$counter,
		incremented,
		decremented,
	]);

	return (
		<>
			<h1>Count: {counter}</h1>
			<button type="button" onClick={onIncremented}>
				Increment
			</button>
			<button type="button" onClick={onDecremented}>
				Decrement
			</button>
		</>
	);
};

export default App;
