import { useReducer } from "react";
import "./App.css";

type ItemKey = "frames" | "beams" | "bolts" | "sheets";

interface Item {
  key: ItemKey;
  label: string;
  dependencies: ItemKey[];
}

type State = Record<ItemKey, boolean>;

type Action = { type: "TOGGLE"; key: ItemKey };

const items: Item[] = [
  { key: "frames", label: "Frames", dependencies: [] },
  { key: "beams", label: "Beams", dependencies: ["frames"] },
  { key: "bolts", label: "Bolts", dependencies: ["beams", "frames", "sheets"] },
  { key: "sheets", label: "Sheets", dependencies: [] },
];

const initialState: State = items.reduce((acc, item) => {
  acc[item.key] = true;
  return acc;
}, {} as State);

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, [action.key]: !state[action.key] };
    default:
      return state;
  }
};

function evaluateBgColor(item: Item, state: State): string {
  if (!item.dependencies.length) return "";
  const allDependenciesActive = item.dependencies.every((dep) => state[dep]);
  return allDependenciesActive ? "" : "red";
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <div key={item.key}>
          <label
            htmlFor={item.key}
            style={{ backgroundColor: evaluateBgColor(item, state) }}
          >
            <input
              checked={state[item.key]}
              onChange={() => dispatch({ type: "TOGGLE", key: item.key })}
              type="checkbox"
              id={item.key}
            />
            {item.label}
          </label>
        </div>
      ))}
    </div>
  );
}

export default App;
