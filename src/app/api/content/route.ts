import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'content.json');

function readData() {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return null;
  }
}

function writeData(data: any) {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
}

export async function GET() {
  const data = readData();
  if (!data) {
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function PUT(request: NextRequest) {
  try {
    const updates = await request.json();
    const currentData = readData();

    if (!currentData) {
      return NextResponse.json({ error: 'Failed to read current data' }, { status: 500 });
    }

    // Deep merge the updates
    const updatedData = { ...currentData, ...updates };

    if (writeData(updatedData)) {
      return NextResponse.json({ success: true, data: updatedData });
    } else {
      return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
  } catch (error) {
    console.error('Error updating data:', error);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}