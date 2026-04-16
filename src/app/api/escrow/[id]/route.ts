import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Escrow from '@/models/Escrow';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const escrow = await Escrow.findById(id);

    if (!escrow) {
      return NextResponse.json({ error: 'Escrow not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: escrow });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
