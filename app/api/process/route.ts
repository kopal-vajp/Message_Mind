import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { processDataset } from '@/lib/data-processor';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // In a real app, this would trigger processing of a specific dataset ID
    // For now, it accepts raw data, processes it, and returns it.
    const processed = processDataset(body.data || []);
    
    return NextResponse.json({ 
      success: true,
      processed
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process data' }, { status: 500 });
  }
}
