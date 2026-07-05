"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Calendar, Check, Clock } from "lucide-react";

const bookingSchema = z.object({
  firstName: z.string().min(2, "Minst 2 tecken"),
  lastName: z.string().min(2, "Minst 2 tecken"),
  email: z.string().email("Ogiltig e-postadress"),
  phone: z.string().min(8, "Ange ett giltigt telefonnummer"),
  service: z.string().min(1, "Välj en behandling"),
  preferredDate: z.string().min(1, "Välj ett datum"),
  preferredTime: z.string().min(1, "Välj en tid"),
  notes: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

const services = [
  { value: "hijama", label: "Hijama Terapi — 895 SEK (60 min)" },
  { value: "deep-tissue", label: "Djupvävsmassage — 995 SEK (75 min)" },
  { value: "relaxation", label: "Avkopplande Massage — 795 SEK (60 min)" },
  { value: "wellness", label: "Wellness Behandling — 1 295 SEK (90 min)" },
  { value: "dry-cupping", label: "Torrkoppning — 695 SEK (45 min)" },
  { value: "consultation", label: "Gratis Konsultation (30 min)" },
];

const timeSlots = [
  "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00",
];

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (_data: BookingForm) => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    toast.success("Bokningsförfrågan skickad! Vi bekräftar inom 2 timmar.");
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 px-6 pt-20">
        <div className="text-center max-w-lg">
          <div className="w-20 h-20 rounded-full bg-gold-400/15 flex items-center justify-center mx-auto mb-6">
            <Check size={36} className="text-gold-500" strokeWidth={2} />
          </div>
          <h1 className="font-heading text-4xl font-light text-charcoal-900 mb-4">
            Tack för din bokning!
          </h1>
          <p className="text-charcoal-600 leading-relaxed mb-8">
            Vi har tagit emot din bokningsförfrågan och återkommer med en bekräftelse
            inom 2 timmar via e-post eller telefon.
          </p>
          <Button asChild className="bg-charcoal-900 text-cream-50 rounded-full px-8">
            <Link href="/">Tillbaka till startsidan</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_image.jpg"
            alt="Boka tid"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-charcoal-900/60 to-charcoal-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-medium tracking-[0.25em] uppercase mb-4">Reservera Din Tid</p>
          <h1 className="font-heading text-5xl lg:text-7xl font-light text-white mb-6 leading-tight">
            Boka Din{" "}
            <span className="italic font-normal text-gradient-gold">Behandling</span>
          </h1>
          <div className="h-px w-24 bg-linear-to-r from-transparent via-gold-500 to-transparent mx-auto mb-6" />
          <p className="text-cream-200/80 text-lg max-w-xl mx-auto leading-relaxed">
            Fyll i formuläret nedan och vi bekräftar din bokning inom 2 timmar.
          </p>
        </div>
      </section>

      {/* Booking form */}
      <section className="section-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white rounded-2xl p-8 border border-cream-200">
                  <h2 className="font-heading text-xl font-medium text-charcoal-900 mb-5">
                    Praktisk Information
                  </h2>
                  <div className="space-y-4 text-sm text-charcoal-600">
                    <div className="flex items-start gap-3">
                      <Clock size={16} className="text-gold-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-medium text-charcoal-800 mb-0.5">Öppettider</div>
                        <p>Mån–Fre: 09:00–20:00<br />Lördag: 10:00–17:00</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar size={16} className="text-gold-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-medium text-charcoal-800 mb-0.5">Bekräftelse</div>
                        <p>Vi bekräftar alla bokningar inom 2 timmar under öppettider.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-charcoal-900 rounded-2xl p-8">
                  <h3 className="font-heading text-lg font-medium text-white mb-4">Avbokningspolicy</h3>
                  <ul className="space-y-2.5 text-sm text-cream-300">
                    {[
                      "Gratis avbokning upp till 24h innan",
                      "50% avgift vid sen avbokning",
                      "100% vid utebliven behandling",
                      "Kostnadsfri ombokning",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={13} className="text-gold-400 mt-0.5 shrink-0" strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 lg:p-10 border border-cream-200 shadow-sm"
              >
                <h2 className="font-heading text-2xl font-medium text-charcoal-900 mb-8">
                  Bokningsuppgifter
                </h2>

                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-xs uppercase tracking-wider text-charcoal-600">
                      Förnamn *
                    </Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      placeholder="Anna"
                      className={`border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg ${errors.firstName ? "border-red-400" : ""}`}
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-500">{errors.firstName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-xs uppercase tracking-wider text-charcoal-600">
                      Efternamn *
                    </Label>
                    <Input
                      id="lastName"
                      {...register("lastName")}
                      placeholder="Lindström"
                      className={`border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg ${errors.lastName ? "border-red-400" : ""}`}
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-500">{errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wider text-charcoal-600">
                      E-postadress *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="anna@example.se"
                      className={`border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg ${errors.email ? "border-red-400" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs uppercase tracking-wider text-charcoal-600">
                      Telefon *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="+46 70 123 45 67"
                      className={`border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg ${errors.phone ? "border-red-400" : ""}`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-500">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Service */}
                <div className="space-y-2 mb-5">
                  <Label className="text-xs uppercase tracking-wider text-charcoal-600">Behandling *</Label>
                  <Select onValueChange={(v) => setValue("service", v as string)}>
                    <SelectTrigger className="border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg">
                      <SelectValue placeholder="Välj behandling" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service && <p className="text-xs text-red-500">{errors.service.message}</p>}
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div className="space-y-2">
                    <Label htmlFor="preferredDate" className="text-xs uppercase tracking-wider text-charcoal-600">
                      Önskat Datum *
                    </Label>
                    <Input
                      id="preferredDate"
                      type="date"
                      {...register("preferredDate")}
                      min={new Date().toISOString().split("T")[0]}
                      className={`border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg ${errors.preferredDate ? "border-red-400" : ""}`}
                    />
                    {errors.preferredDate && <p className="text-xs text-red-500">{errors.preferredDate.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-charcoal-600">Önskad Tid *</Label>
                    <Select onValueChange={(v) => setValue("preferredTime", v as string)}>
                      <SelectTrigger className="border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg">
                        <SelectValue placeholder="Välj tid" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.preferredTime && <p className="text-xs text-red-500">{errors.preferredTime.message}</p>}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2 mb-8">
                  <Label htmlFor="notes" className="text-xs uppercase tracking-wider text-charcoal-600">
                    Anteckningar (valfritt)
                  </Label>
                  <Textarea
                    id="notes"
                    {...register("notes")}
                    rows={3}
                    placeholder="Berätta om eventuella hälsotillstånd, önskemål eller frågor..."
                    className="border-cream-200 bg-cream-50 focus:border-gold-400 rounded-lg resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-charcoal-900 rounded-full py-6 font-semibold text-base tracking-wide disabled:opacity-60"
                >
                  {isSubmitting ? "Skickar..." : "Skicka Bokningsförfrågan"}
                </Button>

                <p className="text-xs text-charcoal-400 text-center mt-4">
                  Genom att boka accepterar du vår{" "}
                  <Link href="/privacy" className="text-gold-600 hover:underline">integritetspolicy</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
