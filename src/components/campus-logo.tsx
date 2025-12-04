import { GraduationCap } from 'lucide-react';

export function CampusLogo() {
  return (
    <div className="flex items-center gap-2">
      <GraduationCap className="h-7 w-7 text-primary" />
      <h1 className="font-headline text-2xl font-bold tracking-tighter text-foreground">
        Smart Campus Assistant
      </h1>
    </div>
  );
}
