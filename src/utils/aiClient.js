import { getFunctions, httpsCallable } from "firebase/functions";
import { app } from "../firebase-config";

const functions = getFunctions(app); // uses your initialized app

export async function pingAI(name = "developer") {
  const callable = httpsCallable(functions, "pingAI");
  const res = await callable({ name });
  return res.data; // { ok, message, serverTime }
}
