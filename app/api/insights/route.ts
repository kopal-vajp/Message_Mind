import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // In a real scenario, this would aggregate data directly from Supabase
    const { data, error } = await supabase.from('users').select('engagement_score, segment, churn_risk');
    
    if (error) throw error;

    return NextResponse.json({ 
      success: true,
      data: data || []
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}
