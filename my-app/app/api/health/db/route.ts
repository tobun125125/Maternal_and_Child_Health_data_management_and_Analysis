import { connection } from "next/server";

import { db } from "@/lib/db";

type HealthRow = {
  databaseName: string;
  serverVersion: string;
  serverTime: Date;
};

// GET /api/health/db: checks that the app can reach SQL Server.
export async function GET() {
  // Run at request time, not during prerendering at build.
  await connection();

  try {
    const request = await db();
    const { recordset } = await request.query<HealthRow>(
      `SELECT DB_NAME() AS databaseName,
              CAST(SERVERPROPERTY('ProductVersion') AS NVARCHAR(128)) AS serverVersion,
              SYSDATETIME() AS serverTime`,
    );
    return Response.json({ ok: true, ...recordset[0] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}
