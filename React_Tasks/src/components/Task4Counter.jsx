import React, { useReducer, useState } from "react";

const initialState = { count: 0 };
const counterReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "RESET":
      return { count: 0 };
    case "STEP_INC":
      return { count: state.count + action.payload };
    default:
      return state;
  }
};

const Task4Counter = () => {
  const [state, dispatch] = useReducer(counterReducer, initialState);
  const [step, setStep] = useState(5);

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-8 border-b pb-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800">useReducer Counter</h2>
        <p className="text-gray-500 mt-1">
          Complex state management with actions.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
        <div className="text-7xl font-black text-indigo-600 mb-8 font-mono">
          {state.count}
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => dispatch({ type: "DECREMENT" })}
            className="w-14 h-14 rounded-full bg-gray-100 text-gray-800 text-2xl font-bold hover:bg-gray-200 active:scale-95 transition-all shadow-sm"
          >
            -
          </button>

          <button
            onClick={() => dispatch({ type: "RESET" })}
            className="px-6 h-14 rounded-full bg-red-100 text-red-600 font-bold hover:bg-red-200 active:scale-95 transition-all shadow-sm uppercase tracking-wider text-sm"
          >
            Reset
          </button>

          <button
            onClick={() => dispatch({ type: "INCREMENT" })}
            className="w-14 h-14 rounded-full bg-indigo-600 text-white text-2xl font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
          >
            +
          </button>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <p className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">
            Custom Step
          </p>
          <div className="flex gap-2 justify-center max-w-[200px] mx-auto">
            <input
              type="number"
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              className="w-20 text-center px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono text-lg"
            />
            <button
              onClick={() => dispatch({ type: "STEP_INC", payload: step })}
              className="flex-1 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 active:scale-95 transition-all"
            >
              Add +{step}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Task4Counter;
