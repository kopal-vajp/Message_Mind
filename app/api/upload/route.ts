import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { processDataset } from '@/lib/data-processor';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { data } = body; // Array of raw objects

    if (!data || !Array.isArray(data)) {
      return NextResponse.json({ error: 'Invalid dataset format' }, { status: 400 });
    }

    // Process dataset
    const processed = processDataset(data);

    // Insert into Supabase
    // Using placeholder logic. Assuming public.users table structure matches.
    const { error } = await supabase.from('users').insert(
      processed.map(p => ({
        attributes: p.attributes,
        engagement_score: p.engagement_score,
        segment: p.segment,
        churn_risk: p.churn_risk
      }))
    );

    if (error) {
      console.error('Supabase Error:', error);
      return NextResponse.json({ error: 'Failed to store in database' }, { status: 500 });
    }

    return NextResponse.json({ 
      message: 'Dataset processed and stored successfully',
      processedRecords: processed.length 
    });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
