"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setStatus("");
      return;
    }

    setStatus(
      "Le formulaire est valide. L'envoi n'est pas encore connecté ; aucune donnée n'a été envoyée.",
    );
  }

  return (
    <form
      className="grid gap-5"
      noValidate
      onSubmit={handleSubmit}
      aria-describedby="contact-form-status"
    >
      <Input
        id="contact-name"
        name="name"
        label="Nom"
        autoComplete="name"
        required
        minLength={2}
        placeholder="Votre nom"
      />
      <Input
        id="contact-email"
        name="email"
        label="Adresse e-mail"
        type="email"
        autoComplete="email"
        required
        placeholder="vous@exemple.fr"
      />
      <Input
        id="contact-subject"
        name="subject"
        label="Sujet"
        required
        minLength={3}
        placeholder="Le sujet de votre message"
      />
      <div className="grid gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-sm font-medium text-slate-700"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder="Comment pouvons-nous vous aider ?"
          className="w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-indigo-500 focus-visible:ring-4 focus-visible:ring-indigo-100"
        />
        <p className="text-sm text-slate-500">
          Décrivez votre demande en au moins 10 caractères.
        </p>
      </div>
      <Button type="submit" className="w-full sm:w-fit">
        Envoyer le message
        <Send aria-hidden="true" size={16} />
      </Button>
      <p
        id="contact-form-status"
        role="status"
        aria-live="polite"
        className="min-h-5 text-sm text-slate-600"
      >
        {status}
      </p>
    </form>
  );
}
