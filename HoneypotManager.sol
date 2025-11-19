// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IHoneypot {
    event Deposit(address indexed user, uint256 amount, uint256 timestamp);
    event Withdraw(address indexed user, uint256 amount, uint256 timestamp);
    event Attempt(address indexed caller, string action, uint256 value, uint256 timestamp);
}

contract HoneypotManager {
    address public owner;
    address[] public honeypots;

    event HoneypotRegistered(address indexed honeypot, address indexed registrant, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /// @notice Register a honeypot contract address
    function registerHoneypot(address honeypotAddr) external {
        // For simplicity allow anyone to register; in production restrict to owner
        honeypots.push(honeypotAddr);
        emit HoneypotRegistered(honeypotAddr, msg.sender, block.timestamp);
    }

    function getHoneypots() external view returns (address[] memory) {
        return honeypots;
    }
}
