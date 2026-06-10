import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.VITE_DATABASE_URL;

let sql: ReturnType<typeof neon> | null = null;

if (databaseUrl && !databaseUrl.includes('usuario:contraseña')) {
  try {
    sql = neon(databaseUrl);
  } catch (error) {
    console.warn('Error al conectar con Neon:', error);
    sql = null;
  }
}

export { sql };

/**
 * Verifica si hay conexión a Neon PostgreSQL.
 * Si no hay conexión, los servicios funcionan en modo demo
 * con datos hardcodeados y no persisten entre sesiones.
 *
 * Limitaciones conocidas del modo demo:
 * - Los IDs se generan con un contador en memoria (no persisten)
 * - Los datos se pierden al recargar la página
 * - Los filtros SQL solo funcionan en memoria
 */
export function isConnected(): boolean {
  return sql !== null;
}

export async function testConnection(): Promise<boolean> {
  if (!sql) return false;
  try {
    await sql`SELECT 1`;
    return true;
  } catch (error) {
    console.error('Error de conexión:', error);
    return false;
  }
}
