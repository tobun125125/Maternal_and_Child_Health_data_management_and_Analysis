import "server-only";

// The msnodesqlv8 driver (ODBC) supports Windows Authentication, which the
// default tedious driver does not.
import * as sql from "mssql/msnodesqlv8";

export { sql };

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name} (set it in .env.local)`);
  }
  return value;
}

// The msnodesqlv8 pool reads `connectionString` from the top level of the
// config, but @types/mssql only declares it under `options`.
type MsnodesqlConfig = sql.config & { connectionString: string };

function getConfig(): MsnodesqlConfig {
  const server = requireEnv("DB_SERVER");
  const port = process.env.DB_PORT ?? "1433";
  const database = requireEnv("DB_NAME");
  const driver = process.env.DB_ODBC_DRIVER ?? "ODBC Driver 18 for SQL Server";
  const trustCert = process.env.DB_TRUST_SERVER_CERT === "true" ? "yes" : "no";

  return {
    server,
    database,
    // Windows Authentication: connects as the Windows user running the app.
    connectionString:
      `Driver={${driver}};Server=${server},${port};Database=${database};` +
      `Trusted_Connection=yes;TrustServerCertificate=${trustCert};`,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30_000,
    },
  };
}

// Keep one pool per server process. In `next dev`, modules are re-evaluated on
// hot reload, so the pool is cached on globalThis to avoid opening new pools.
const globalForDb = globalThis as typeof globalThis & {
  mssqlPool?: Promise<sql.ConnectionPool>;
};

export function getPool(): Promise<sql.ConnectionPool> {
  if (!globalForDb.mssqlPool) {
    const pool = new sql.ConnectionPool(getConfig());
    globalForDb.mssqlPool = pool.connect().catch((error: unknown) => {
      // Let the next call retry instead of reusing a failed connection.
      globalForDb.mssqlPool = undefined;
      throw error;
    });
  }
  return globalForDb.mssqlPool;
}

/**
 * Creates a request on the shared pool. Always pass user input with
 * `.input(name, type, value)`, never by building the SQL string.
 *
 * @example
 * const req = await db();
 * const { recordset } = await req
 *   .input("id", sql.Int, motherId)
 *   .query<MotherRow>("SELECT * FROM dbo.Mothers WHERE MotherId = @id");
 */
export async function db(): Promise<sql.Request> {
  const pool = await getPool();
  return pool.request();
}
