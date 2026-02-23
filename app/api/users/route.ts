// Next.js API route for getting sellers
import { NextRequest, NextResponse } from 'next/server';
import { getUsers } from '@/lib/users';

export async function GET(req: NextRequest) {
  try {
    const users = await getUsers();
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
