// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract WasteTracker {

    struct Waste {
        uint256 wasteId;
        string category;
        string location;
        string status;
        address updatedBy;
        uint256 timestamp;
    }

    mapping(uint256 => Waste[]) private wasteHistory;

    event WasteUpdated(
        uint256 wasteId,
        string status,
        address updatedBy,
        uint256 timestamp
    );

    function updateWaste(
        uint256 wasteId,
        string memory category,
        string memory location,
        string memory status
    ) public {

        wasteHistory[wasteId].push(
            Waste(
                wasteId,
                category,
                location,
                status,
                msg.sender,
                block.timestamp
            )
        );

        emit WasteUpdated(
            wasteId,
            status,
            msg.sender,
            block.timestamp
        );
    }

    function getHistory(
        uint256 wasteId
    ) public view returns (Waste[] memory) {
        return wasteHistory[wasteId];
    }
}