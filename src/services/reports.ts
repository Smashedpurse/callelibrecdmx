import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query,
  serverTimestamp, updateDoc, Timestamp, Unsubscribe,
} from "firebase/firestore";
import { db } from "../firebase";
import { ReportInput, ReportStatus } from "../validation";

export interface Report {
  id: string;
  street: string;
  status: ReportStatus;
  note: string;
  userId: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

const COL = "reports";
const toDate = (t: unknown): Date | null => (t instanceof Timestamp ? t.toDate() : null);

/** CREATE: agrega un reporte de disponibilidad. */
export async function createReport(input: ReportInput, userId: string): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    street: input.street.trim(),
    status: input.status,
    note: input.note.trim(),
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** READ: escucha en tiempo real la lista de reportes (más recientes primero). */
export function subscribeReports(
  onData: (reports: Report[]) => void,
  onError: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, COL), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) =>
      onData(
        snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            street: x.street,
            status: x.status,
            note: x.note ?? "",
            userId: x.userId,
            createdAt: toDate(x.createdAt),
            updatedAt: toDate(x.updatedAt),
          } as Report;
        })
      ),
    onError
  );
}

/** UPDATE: modifica un reporte existente (solo su autor, según las reglas de Firestore). */
export async function updateReport(id: string, input: ReportInput): Promise<void> {
  await updateDoc(doc(db, COL, id), {
    street: input.street.trim(),
    status: input.status,
    note: input.note.trim(),
    updatedAt: serverTimestamp(),
  });
}

/** DELETE: elimina un reporte (solo su autor, según las reglas de Firestore). */
export async function deleteReport(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id));
}
