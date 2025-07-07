import { useAppCreateSelector } from "../";

export const useCounterSelector = useAppCreateSelector([(state) => state.counter.value], (state => state));
