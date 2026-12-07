import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { loadPaddockStalls, savePaddockStalls } from "../data/paddockStore";
import { seedPaddockStalls } from "../data/stallSeed";
import { clearPaddockStall } from "./clearPaddockStall";
import { markPaddockStall } from "./markPaddockStall";
import type { PaddockStall } from "./paddockTypes";

type PaddockStallApi = {
  stalls: PaddockStall[];
  markedCount: number;
  canMark: boolean;
  canClear: boolean;
  markNext: () => void;
  clearLast: () => void;
};

const PaddockStallContext = createContext<PaddockStallApi | null>(null);

export function PaddockStallProvider({ children }: { children: ReactNode }) {
  const [stalls, setStalls] = useState(seedPaddockStalls);
  const edited = useRef(false);

  useEffect(() => {
    let live = true;
    loadPaddockStalls()
      .then((stored) => {
        if (!live || edited.current || !stored) {
          return;
        }
        setStalls(stored);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  const markNext = useCallback(() => {
    edited.current = true;
    setStalls((current) => {
      const next = markPaddockStall(current);
      if (next !== current) {
        void savePaddockStalls(next).catch(() => undefined);
      }
      return next;
    });
  }, []);

  const clearLast = useCallback(() => {
    edited.current = true;
    setStalls((current) => {
      const next = clearPaddockStall(current);
      if (next !== current) {
        void savePaddockStalls(next).catch(() => undefined);
      }
      return next;
    });
  }, []);

  const markedCount = useMemo(
    () => stalls.filter((stall) => stall.mark === "marked").length,
    [stalls],
  );
  const canMark = markedCount < stalls.length;
  const canClear = markedCount > 0;

  const value = useMemo<PaddockStallApi>(
    () => ({
      stalls,
      markedCount,
      canMark,
      canClear,
      markNext,
      clearLast,
    }),
    [stalls, markedCount, canMark, canClear, markNext, clearLast],
  );

  return (
    <PaddockStallContext.Provider value={value}>
      {children}
    </PaddockStallContext.Provider>
  );
}

export function usePaddockStall(): PaddockStallApi {
  const value = useContext(PaddockStallContext);
  if (!value) {
    throw new Error("Paddock stall rail is missing its provider");
  }
  return value;
}
