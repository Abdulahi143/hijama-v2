"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const contactInfo = [
  { icon: Phone, label: "Telefon", value: "+46 123 456 789", href: "tel:+46123456789" },
  { icon: Mail, label: "E-post", value: "info@hijamamassage.se", href: "mailto:info@hijamamassage.se" },
  { icon: MapPin, label: "Adress", value: "Storgatan 1, 123 45 Stockholm", href: "#" },
  { icon: Clock, label: "Öppettider", value: "Mån–Fre 09–20, Lör 10–17", href: "#" },
];

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const EMPTY: FormState = { firstName: "", lastName: "", email: "", phone: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(false);

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error ?? "Något gick fel. Försök igen.");
        return;
      }

      toast.success("Meddelandet skickat! Vi återkommer inom 24 timmar.");
      setForm(EMPTY);
    } catch {
      toast.error("Nätverksfel. Kontrollera din anslutning och försök igen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-white py-24 lg:py-32" aria-label="Kontakta oss" id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info column */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold-500 text-xs font-medium tracking-[0.25em] uppercase mb-3"
            >
              Kontakta Oss
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl lg:text-5xl font-light text-charcoal-900 mb-4"
            >
              Vi finns här{" "}
              <span className="italic font-normal text-gradient-gold">för dig</span>
            </motion.h2>
            <div className="divider-gold w-16 mb-8" />

            <p className="text-charcoal-600 leading-relaxed mb-10">
              Har du frågor om våra behandlingar, vill boka en konsultation eller
              bara veta mer? Tveka inte att höra av dig. Vi svarar inom 24 timmar.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-cream-100 group-hover:bg-gold-400/15 flex items-center justify-center shrink-0 transition-colors">
                    <item.icon size={18} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="text-xs text-charcoal-500 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-charcoal-800 group-hover:text-gold-600 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-cream-50 border border-cream-200 rounded-2xl p-8 lg:p-10"
            >
              <h3 className="font-heading text-2xl font-medium text-charcoal-900 mb-6">
                Skicka ett meddelande
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-xs uppercase tracking-wider text-charcoal-600">
                    Förnamn
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    required
                    placeholder="Anna"
                    value={form.firstName}
                    onChange={set("firstName")}
                    className="border-cream-200 bg-white focus:border-gold-400 rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-xs uppercase tracking-wider text-charcoal-600">
                    Efternamn
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    required
                    placeholder="Lindström"
                    value={form.lastName}
                    onChange={set("lastName")}
                    className="border-cream-200 bg-white focus:border-gold-400 rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-2 mb-5">
                <Label htmlFor="email" className="text-xs uppercase tracking-wider text-charcoal-600">
                  E-postadress
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="anna@example.se"
                  value={form.email}
                  onChange={set("email")}
                  className="border-cream-200 bg-white focus:border-gold-400 rounded-lg"
                />
              </div>

              <div className="space-y-2 mb-5">
                <Label htmlFor="phone" className="text-xs uppercase tracking-wider text-charcoal-600">
                  Telefon (valfritt)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+46 70 123 45 67"
                  value={form.phone}
                  onChange={set("phone")}
                  className="border-cream-200 bg-white focus:border-gold-400 rounded-lg"
                />
              </div>

              <div className="space-y-2 mb-7">
                <Label htmlFor="message" className="text-xs uppercase tracking-wider text-charcoal-600">
                  Meddelande
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Berätta om vad du önskar hjälp med..."
                  value={form.message}
                  onChange={set("message")}
                  className="border-cream-200 bg-white focus:border-gold-400 rounded-lg resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 rounded-full py-6 font-medium tracking-wide disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Skickar...
                  </>
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Skicka Meddelande
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
