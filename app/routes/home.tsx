import { CounterActions } from "@/store/features/counter";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Beautiful Counter App" },
    { name: "description", content: "A sleek and modern counter application!" },
  ];
}

export default function Home() {
  const counter = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30 max-w-md w-full">
        <div className="text-center">
          {/* Header */}
          <h1 className="text-4xl font-bold text-white mb-2">
            ✨ Counter App
          </h1>
          <p className="text-white/80 mb-8">
            Beautiful Redux Counter
          </p>

          {/* Counter Display */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-white/30 backdrop-blur-sm rounded-full border-4 border-white/50 shadow-lg">
              <span className="text-5xl font-bold text-white drop-shadow-lg">
                {counter}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                console.log("Decrement button clicked");
                dispatch(CounterActions.decremented());
              }}
              className="group relative px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 active:scale-95 border-2 border-red-400"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
                Decrement
              </span>
            </button>

            <button
              onClick={() => {
                console.log("Increment button clicked");
                dispatch(CounterActions.incremented());
              }}
              className="group relative px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 active:scale-95 border-2 border-green-400"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Increment
              </span>
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-white/60 text-sm">
            Click the buttons to change the counter value
          </div>
        </div>
      </div>
    </div>
  );
}
