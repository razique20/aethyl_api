import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Escrow from '@/models/Escrow';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { id, txHash } = await req.json();

    if (!id || !txHash) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const escrow = await Escrow.findByIdAndUpdate(
      id,
      { txHash, status: 'Refunded' },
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
