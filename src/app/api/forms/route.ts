import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { validateFormPayload, type FormPayload } from "@/lib/form-utils";

export const runtime = "nodejs";

function convertCamelToSnake(payload: FormPayload): Record<string, unknown> {
  const snakeCase: Record<string, unknown> = {
    id: typeof crypto?.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}`,
    created_at: new Date().toISOString(),
    form_type: payload.formType,
    origin: payload.origin,
  };

  // Add all other fields as-is (they'll map to snake_case columns)
  if ('name' in payload && payload.name) snakeCase.name = payload.name;
  if ('email' in payload && payload.email) snakeCase.email = payload.email;
  if ('phone' in payload && payload.phone) snakeCase.phone = payload.phone;
  if ('subject' in payload && payload.subject) snakeCase.subject = payload.subject;
  if ('message' in payload && payload.message) snakeCase.message = payload.message;
  if ('currentCity' in payload && payload.currentCity) snakeCase.current_city = payload.currentCity;
  if ('company' in payload && payload.company) snakeCase.company = payload.company;
  if ('location' in payload && payload.location) snakeCase.location = payload.location;
  if ('infrastructureType' in payload && payload.infrastructureType) snakeCase.infrastructure_type = payload.infrastructureType;
  if ('productInterest' in payload && payload.productInterest) snakeCase.product_interest = payload.productInterest;
  if ('quantity' in payload && payload.quantity) snakeCase.quantity = payload.quantity;

  return snakeCase;
}

export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed. Use the Supabase dashboard to view submissions." },
    { status: 405 }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  let payload: FormPayload;
  try {
    payload = validateFormPayload(body);
  } catch {
    return NextResponse.json(
      { error: "Invalid form data." },
      { status: 422 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const submission = convertCamelToSnake(payload);

    const { error } = await supabase
      .from('form_submissions')
      .insert(submission);

    if (error) {
      console.error('Error inserting submission:', error);
      return NextResponse.json(
        { error: 'Failed to save submission' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, submissionId: submission.id }, { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Database connection failed' },
      { status: 500 }
    );
  }
}

