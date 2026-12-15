"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { politicianProfile } from "@/data/profile";

export default function CitizenDeskForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      id="citizen-desk"
      className="bg-stone-900 py-16 text-stone-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-500">
              Official Correspondence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Office &amp; Direct Contact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
              For trader welfare representations, Lucknow civic matters, or
              official scheduling, please reach out to the office directly.
            </p>

            <div className="mt-8 space-y-5 border-t border-stone-800 pt-8 text-sm text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p>{politicianProfile.constituency}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <a
                    href={`tel:${politicianProfile.helpline.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {politicianProfile.helpline}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <a
                    href={`mailto:${politicianProfile.email}`}
                    className="hover:text-white"
                  >
                    {politicianProfile.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-stone-700 bg-white p-6 text-stone-900 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-stone-900"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-serif text-2xl font-bold text-stone-900">
                    Message Received
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Thank you, <span className="font-semibold">{name}</span>.
                    Your note has been recorded for review by the office.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 border border-stone-900 bg-stone-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-stone-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
                    >
                      Subject / Organization
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-600"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full border border-stone-900 bg-stone-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-stone-800"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
