import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Faculty } from '@/lib/types';
import { Building, Mail, Phone, User } from 'lucide-react';

type FacultyCardProps = {
  data: Faculty[];
};

export default function FacultyCard({ data }: FacultyCardProps) {
  const getImage = (id: string | undefined) => {
    if (!id) return undefined;
    return PlaceHolderImages.find(img => img.id === id);
  };

  return (
    <div className="w-full space-y-4">
      <h3 className="font-headline text-lg font-semibold">Faculty Directory</h3>
      <div className="space-y-3">
        {data.map(person => {
          const img = getImage(person.avatar);
          return (
            <Card key={person.id}>
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                <Avatar>
                  {img && <AvatarImage src={img.imageUrl} alt={person.name} data-ai-hint={img.imageHint} />}
                  <AvatarFallback>
                    {person.name
                      .split(' ')
                      .map(n => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-base">{person.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{person.title}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 pt-2 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Building className="h-4 w-4" />
                  <span>{person.department}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${person.email}`} className="hover:underline">
                    {person.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{person.phone}</span>
                </div>
                 <div className="flex items-center gap-3 text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>{person.office}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
