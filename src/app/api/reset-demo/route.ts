import { NextResponse } from "next/server";
import { resetStateToCleanDemo } from "@/lib/store";

export async function POST() {
  const cleanState = resetStateToCleanDemo();
  return NextResponse.json({
    ok: true,
    message: "Demo state restored to clean 2026 Zimbabwe highway baseline.",
    state: cleanState,
  });
}

