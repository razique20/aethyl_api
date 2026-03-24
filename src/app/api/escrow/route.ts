import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Escrow from '@/models/Escrow';

export async function GET() {
  try {
    await dbConnect();
    const escrows = await Escrow.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: escrows });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
