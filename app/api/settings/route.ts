import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  let settings = await prisma.settings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: { id: "default" },
    });
  }

  return NextResponse.json(settings);
}

export async function PATCH(request: NextRequest) {
  try {
    const data = await request.json();

    const settings = await prisma.settings.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    // 重置学习进度
    await prisma.studyLog.deleteMany();
    await prisma.progress.deleteMany();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error resetting data:", error);
    return NextResponse.json({ error: "Failed to reset data" }, { status: 500 });
  }
}
