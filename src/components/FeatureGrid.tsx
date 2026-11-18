import { Mic, ScreenShare, MessagesSquare, Gamepad2, CalendarDays, Users, AudioLines, BookOpen, Ticket, ShieldCheck, ScrollText, BadgeCheck, Trophy, Coins, Gift, PartyPopper, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Feature } from "@/lib/site";

const icons: Record<string, LucideIcon> = { Mic, ScreenShare, MessagesSquare, Gamepad2, CalendarDays, Users, AudioLines, BookOpen, Ticket, ShieldCheck, ScrollText, BadgeCheck, Trophy, Coins, Gift, PartyPopper };

export function FeatureCard({ f }: { f: Feature }) {
  const Icon = icons[f.icon] ?? Sparkles;
  return (
    <Card className="h-full bg-card/70 transition-colors hover:border-primary/60">
      <CardContent className="p-6 space-y-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-[#8f84ff]">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold">{f.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
      </CardContent>
    </Card>
  );
}
