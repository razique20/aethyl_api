import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Escrow from '@/models/Escrow';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { id, escrowId, txHash } = await req.json();

    if (!id || !escrowId || !txHash) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const escrow = await Escrow.findByIdAndUpdate(
      id,
      { escrowId, txHash, status: 'Funded' },
      { new: true }
    );

    if (!escrow) {
      return NextResponse.json({ error: 'Escrow not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: escrow });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
