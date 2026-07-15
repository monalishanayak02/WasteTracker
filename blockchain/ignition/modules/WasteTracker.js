import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("WasteTrackerModule", (m) => {
  const wasteTracker = m.contract("WasteTracker");
  return { wasteTracker };
});