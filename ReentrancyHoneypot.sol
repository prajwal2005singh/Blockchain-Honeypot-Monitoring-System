// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Reentrancy Honeypot (vulnerable intentionally)
/// @notice Simple contract: users deposit and withdraw ETH.
/// The withdraw function is intentionally vulnerable: it sends ETH before updating balance.
contract ReentrancyHoneypot {
    mapping(address => uint256) public balances;
    address public owner;

    event Deposit(address indexed user, uint256 amount, uint256 timestamp);
    event Withdraw(address indexed user, uint256 amount, uint256 timestamp);
    event Attempt(address indexed caller, string action, uint256 value, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /// @notice Deposit ETH into the contract
    function deposit() external payable {
        require(msg.value > 0, "zero value");
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value, block.timestamp);
    }

    /// @notice Vulnerable withdraw: sends funds before updating balance (reentrancy)
    function withdraw(uint256 amount) external {
        emit Attempt(msg.sender, "withdraw_called", amount, block.timestamp);

        // send funds first (vulnerable)
        (bool ok,) = msg.sender.call{value: amount}("");
        require(ok, "transfer failed");

        // update balance AFTER sending -> reentrancy vulnerability
        require(balances[msg.sender] >= amount, "insufficient balance");
        balances[msg.sender] -= amount;

        emit Withdraw(msg.sender, amount, block.timestamp);
    }

    /// @notice Helper to check contract ETH balance
    function contractBalance() external view returns (uint256) {
        return address(this).balance;
    }

    // Admin helper: receive ETH (so manager can seed a honeypot)
    receive() external payable {
        emit Attempt(msg.sender, "receive_fallback", msg.value, block.timestamp);
    }

    // Allow owner to self-destruct in future if desired (optional)
    function destroy() external onlyOwner {
        selfdestruct(payable(owner));
    }
}
