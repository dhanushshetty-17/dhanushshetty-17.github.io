"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Copy is unavailable. Select the email address to copy it.");
    }
  }

  return (
    <>
      <button className="button button-quiet" type="button" onClick={copy}>Copy email</button>
      <span className="copy-status" role="status">{message}</span>
    </>
  );
}
