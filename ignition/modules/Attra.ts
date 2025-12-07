import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const AttraModule = buildModule("AttraModule", (m) => {
  const recipient = m.getParameter("recipient");

  const attra = m.contract("Attractor", [recipient]);

  return { attra };
});

export default AttraModule;
