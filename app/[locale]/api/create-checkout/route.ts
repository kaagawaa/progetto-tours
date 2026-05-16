import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const formData = await request.formData();
  console.log(Object.fromEntries(formData.entries()));
  return NextResponse.redirect(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/${locale}/booking/success`, 303);
}
