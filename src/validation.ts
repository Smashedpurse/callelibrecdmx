export type ReportStatus = "libre" | "ocupado" | "incierto";
export const STATUSES: ReportStatus[] = ["libre", "ocupado", "incierto"];

export interface ReportInput {
  street: string;
  status: ReportStatus;
  note: string;
}

/** Normaliza y valida los datos de un reporte. Devuelve un mensaje de error o null si es válido. */
export function validateReport(input: ReportInput): string | null {
  const street = input.street.trim();
  if (street.length < 3) return "La calle debe tener al menos 3 caracteres.";
  if (street.length > 80) return "La calle no debe exceder 80 caracteres.";
  if (!STATUSES.includes(input.status)) return "Estado de disponibilidad no válido.";
  if (input.note.trim().length > 200) return "La nota no debe exceder 200 caracteres.";
  return null;
}

export function validateCredentials(email: string, password: string): string | null {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Correo electrónico no válido.";
  if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
  return null;
}
