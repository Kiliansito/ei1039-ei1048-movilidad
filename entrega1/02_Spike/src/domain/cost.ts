import type { Mode, Vehicle, Prices } from "./types.ts";
// Strategy: each transport mode owns its estimation rules.
const strategies = {
  car: (
    distance: number,
    duration: number,
    weight: number,
    vehicle: Vehicle | undefined,
    prices: Prices,
  ) => {
    const price = vehicle ? prices[vehicle.type] : null;
    return {
      cost:
        vehicle && price != null && Number.isFinite(price)
          ? (distance * vehicle.consumption * price) / 100000
          : null,
      calories: 0,
    };
  },
  bike: (distance: number, duration: number, weight: number) => ({
    cost: 0,
    calories: ((6.8 * 3.5 * weight) / 200) * (duration / 60),
  }),
  foot: (distance: number, duration: number, weight: number) => ({
    cost: 0,
    calories: ((3.5 * 3.5 * weight) / 200) * (duration / 60),
  }),
};
export function estimate(
  mode: Mode,
  distance: number,
  duration: number,
  weight: number,
  vehicle: Vehicle | undefined,
  prices: Prices,
) {
  return strategies[mode](distance, duration, weight, vehicle, prices);
}
