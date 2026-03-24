const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying AethylEscrow...");

  const AethylEscrow = await ethers.getContractFactory("AethylEscrow");
  const escrow = await AethylEscrow.deploy();

  await escrow.waitForDeployment();

  const address = await escrow.getAddress();
  console.log(`AethylEscrow deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
