import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Curatorial Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <header className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
          Institutional Correspondence
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7ADB8]">
          Reach our curatorial board, artist fellowship program, or press archive directly.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="space-y-8 md:col-span-5">
          <div>
            <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
              Curatorial Office
            </h2>
            <p className="mt-2 text-sm text-[#F4F1EA]">{BRAND_CONFIG.curatorialEmail}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
              Press &amp; Publications
            </h2>
            <p className="mt-2 text-sm text-[#F4F1EA]">{BRAND_CONFIG.pressEmail}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
              Artist Fellowships
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A7ADB8]">
              KROMA commissions seasonal real-time WebGL and GLSL sculptural works. Proposals may include shader prototypes and spatial architecture notes.
            </p>
          </div>
        </div>

        <div className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-6 md:col-span-7">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={32} className="mx-auto text-[#5CE0B8]" />
              <h2 className="mt-4 font-serif text-2xl text-[#F4F1EA]">
                Correspondence Logged
              </h2>
              <p className="mt-2 text-sm text-[#A7ADB8]">
                Thank you, {name}. Your inquiry regarding {topic.toLowerCase()} has been prepared for the curatorial desk.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-6 border border-[#F4F1EA]/25 px-5 py-2 text-xs uppercase tracking-wider text-[#F4F1EA] hover:border-[#6E92FF]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {error && (
                <p role="alert" className="border border-red-400/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-200">
                  {error}
                </p>
              )}

              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#A7ADB8]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full border border-[#F4F1EA]/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#6E92FF] focus:outline-none"
                  placeholder="Dr. Astrid Lindqvist"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#A7ADB8]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full border border-[#F4F1EA]/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#6E92FF] focus:outline-none"
                  placeholder="name@institution.org"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#A7ADB8]">
                  Department
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full border border-[#F4F1EA]/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#6E92FF] focus:outline-none"
                >
                  <option value="Curatorial Inquiry">Curatorial Inquiry</option>
                  <option value="Artist Fellowship">Artist Fellowship</option>
                  <option value="Press & Monograph">Press &amp; Monograph</option>
                  <option value="Accessibility Feedback">Accessibility Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#A7ADB8]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full border border-[#F4F1EA]/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F4F1EA] focus:border-[#6E92FF] focus:outline-none"
                  placeholder="Share exhibition inquiries or technical notes..."
                />
              </div>

              <button
                type="submit"
                className="bg-[#F4F1EA] px-6 py-3 text-xs font-semibold tracking-wider text-[#07080B] uppercase transition-colors hover:bg-[#6E92FF]"
              >
                Submit Correspondence
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
