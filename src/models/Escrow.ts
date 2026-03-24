import mongoose, { Schema, Document } from 'mongoose';

export interface IEscrow extends Document {
  escrowId?: string; // Blockchain escrow ID
  payer: string;
  payee: string;
  amount: string;
  status: 'Created' | 'Funded' | 'Released' | 'Refunded';
  txHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EscrowSchema: Schema = new Schema(
  {
    escrowId: { type: String, unique: true, sparse: true },
    payer: { type: String, required: true },
    payee: { type: String, required: true },
    amount: { type: String, required: true },
    status: {
      type: String,
      enum: ['Created', 'Funded', 'Released', 'Refunded'],
      default: 'Created',
    },
    txHash: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Escrow || mongoose.model<IEscrow>('Escrow', EscrowSchema);
