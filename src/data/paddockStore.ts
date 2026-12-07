import AsyncStorage from "@react-native-async-storage/async-storage";

import { isPaddockRail } from "./stallSeed";
import type { PaddockStall } from "../paddock/paddockTypes";

const STORAGE_KEY = "paddock.stall.rail";

export async function loadPaddockStalls(): Promise<PaddockStall[] | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return isPaddockRail(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function savePaddockStalls(stalls: PaddockStall[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stalls));
}
