import SettingsClient from "./settings-client";
import { prisma } from "@/lib/db";

export default async function SettingsPage() {
  let settings = await prisma.settings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: { id: "default" },
    });
  }

  return <SettingsClient initialSettings={settings} />;
}
