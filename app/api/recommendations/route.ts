import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate AI recommendations
    return NextResponse.json({ 
      success: true,
      recommendations: [
        {
          id: "d1",
          decision: "Deploy Aggressive Cross-Sell Campaign via WhatsApp",
          reason: "Segment shows high engagement (>70) and low churn. Conversion probability is optimal for premium products."
        }
      ]
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate recommendations' }, { status: 500 });
  }
}
