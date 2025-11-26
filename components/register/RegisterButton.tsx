"use client";

import { useFormStatus } from "react-dom";

export default function RegisterButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "... en cours" : "Enregistrer"}
    </button>
  );
}
