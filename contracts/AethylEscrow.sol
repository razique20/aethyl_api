// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title AethylEscrow
 * @dev A decentralized escrow contract for secure payments.
 */
contract AethylEscrow {
    enum Status { Created, Funded, Released, Refunded }

    struct Escrow {
        address payer;
        address payee;
        uint256 amount;
        Status status;
    }

    mapping(uint256 => Escrow) public escrows;
    uint256 public escrowCount;

    event EscrowCreated(uint256 indexed escrowId, address indexed payer, address indexed payee);
    event EscrowFunded(uint256 indexed escrowId, uint256 amount);
    event EscrowReleased(uint256 indexed escrowId);
    event EscrowRefunded(uint256 indexed escrowId);

    /**
     * @dev Create a new escrow.
     * @param _payer The address that will pay the funds.
     * @param _payee The address that will receive the funds.
     */
    function createEscrow(address _payer, address _payee) external returns (uint256) {
        escrowCount++;
        escrows[escrowCount] = Escrow({
            payer: _payer,
            payee: _payee,
            amount: 0,
            status: Status.Created
        });

        emit EscrowCreated(escrowCount, _payer, _payee);
        return escrowCount;
    }


    /**
     * @dev Fund an existing escrow.
     * @param _escrowId The ID of the escrow to fund.
     */
    function fundEscrow(uint256 _escrowId) external payable {
        Escrow storage escrow = escrows[_escrowId];
        require(escrow.payer == msg.sender, "Only payer can fund");
        require(escrow.status == Status.Created, "Escrow already funded or finalized");
        require(msg.value > 0, "Funding amount must be greater than 0");

        escrow.amount = msg.value;
        escrow.status = Status.Funded;

        emit EscrowFunded(_escrowId, msg.value);
    }

    /**
     * @dev Release funds to the payee.
     * @param _escrowId The ID of the escrow to release.
     */
    function releaseFunds(uint256 _escrowId) external {
        Escrow storage escrow = escrows[_escrowId];
        require(escrow.payer == msg.sender, "Only payer can release funds");
        require(escrow.status == Status.Funded, "Escrow not funded");

        escrow.status = Status.Released;
        (bool success, ) = payable(escrow.payee).call{value: escrow.amount}("");
        require(success, "Transfer failed");

        emit EscrowReleased(_escrowId);
    }

    /**
     * @dev Refund funds to the payer.
     * @param _escrowId The ID of the escrow to refund.
     */
    function refund(uint256 _escrowId) external {
        Escrow storage escrow = escrows[_escrowId];
        require(
            (escrow.payer == msg.sender || escrow.payee == msg.sender),
            "Unauthorized"
        );
        require(escrow.status == Status.Funded, "Escrow not funded");

        escrow.status = Status.Refunded;
        (bool success, ) = payable(escrow.payer).call{value: escrow.amount}("");
        require(success, "Transfer failed");

        emit EscrowRefunded(_escrowId);
    }


    /**
     * @dev Get escrow details.
     */
    function getEscrow(uint256 _escrowId) external view returns (
        address payer,
        address payee,
        uint256 amount,
        Status status
    ) {
        Escrow memory escrow = escrows[_escrowId];
        return (escrow.payer, escrow.payee, escrow.amount, escrow.status);
    }
}
