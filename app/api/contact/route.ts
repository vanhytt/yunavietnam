import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, phone, industry, product, quantity, note, language } = body;

    // Basic validation
    if (!fullName || !phone) {
      return NextResponse.json(
        { success: false, error: 'Full name and phone are required' },
        { status: 400 }
      );
    }

    // Get Google Script URL from environment
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (!googleScriptUrl) {
      console.error('GOOGLE_SCRIPT_URL is not configured');
      return NextResponse.json(
        { success: false, error: 'Service configuration error' },
        { status: 500 }
      );
    }

    // Send data to Google Apps Script
    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName,
        phone,
        industry: industry || '',
        product: product || '',
        quantity: quantity || '',
        note: note || '',
        language: language || 'vi',
        timestamp: new Date().toISOString(),
      }),
      redirect: 'follow', // Handle Google Apps Script redirects
    });

    if (!response.ok) {
      throw new Error(`Google Script returned status: ${response.status}`);
    }

    const result = await response.json();

    if (result && (result.status === 'error' || result.result === 'error')) {
      throw new Error(result.message || 'Google Apps Script reported an error');
    }
    
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to submit request' 
      },
      { status: 500 }
    );
  }
}
