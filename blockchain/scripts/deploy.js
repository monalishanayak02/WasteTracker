const hre = require("hardhat");

async function main() {

    const WasteTracker = await hre.ethers.getContractFactory("WasteTracker");

    const contract = await WasteTracker.deploy();

    await contract.waitForDeployment();

    console.log(

        "Contract deployed to:",

        await contract.getAddress()

    );

}

main().catch((error) => {

    console.error(error);

    process.exitCode = 1;

});