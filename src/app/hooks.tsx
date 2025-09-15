import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@app/store";
import type { RootState } from "./store-types";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;