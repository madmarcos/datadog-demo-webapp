import { NextRequest, NextResponse } from 'next/server';

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    let param = searchParams.get('nextDelay');
    let nextDelay = 0;
    if (param != null) {
        nextDelay = parseInt(param);
    }

    param = searchParams.get('pythonDelay');
    let pythonDelay = 0;
    if (param != null) {
        pythonDelay = parseInt(param);
    }

    param = searchParams.get('dbDelay');
    let dbDelay = 0;
    if (param != null) {
        dbDelay = parseInt(param);
    }
    // create an error if the user wants
    if(nextDelay === 6) {
        throw new Error();
    }
    await sleep(nextDelay * 1000);
    // call the python backend to get the secret message
    const response = await fetch(`http://localhost:8000/magic?python_delay=${pythonDelay}&db_delay=${dbDelay}`);
    const data = await response.json();
    return NextResponse.json({ message: data.message });
}