export const ESCROW_ABI = [
  "function createEscrow(address _payer, address _payee) external returns (uint256)",
  "function fundEscrow(uint256 _escrowId) external payable",
  "function releaseFunds(uint256 _escrowId) external",
  "function refund(uint256 _escrowId) external",
  "function getEscrow(uint256 _escrowId) external view returns (address payer, address payee, uint256 amount, uint8 status)",
  "event EscrowCreated(uint256 indexed escrowId, address indexed payer, address indexed payee)",
  "event EscrowFunded(uint256 indexed escrowId, uint256 amount)",
  "event EscrowReleased(uint256 indexed escrowId)",
  "event EscrowRefunded(uint256 indexed escrowId)"
];

// Placeholder for deployment address - in a real scenario, this would be updated after deployment
export const ESCROW_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x1B65E105670c0fAbF4Cfc56FEFA0bE61c5FEEaFa";

