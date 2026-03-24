import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Escrow from '@/models/Escrow';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { payer, payee, amount, escrowId, txHash } = await req.json();

    if (!payer || !payee || !amount || !escrowId || !txHash) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const escrow = await Escrow.create({
      payer,
      payee,
      amount,
      escrowId,
      txHash,
      status: 'Created',
    });


    return NextResponse.json({
      success: true,
      data: escrow,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
