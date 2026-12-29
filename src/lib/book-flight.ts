/** Keep optional 3D downloads away from slow connections and budget phones. */
export function canRunBookFlight(device: {
  reducedMotion: boolean;
  saveData: boolean;
  effectiveType: string;
  deviceMemory: number | null;
}): boolean {
  return !device.reducedMotion && !device.saveData &&
    !/2g|3g/.test(device.effectiveType) &&
    !(device.deviceMemory !== null && device.deviceMemory < 4);
}