'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MailIcon, PhoneIcon } from 'lucide-react';

interface FacultyCardProps {
  faculty: {
    name: string;
    title: string;
    department: string;
    email: string;
    phone: string;
    avatar: string;
  };
}

export function FacultyCard({ faculty }: FacultyCardProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={faculty.avatar} alt={faculty.name} />
          <AvatarFallback>{faculty.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <CardTitle>{faculty.name}</CardTitle>
          <CardDescription>{faculty.title}, {faculty.department}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2">
          <MailIcon className="h-4 w-4 text-muted-foreground" />
          <a href={`mailto:${faculty.email}`} className="text-sm text-muted-foreground hover:underline">
            {faculty.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <PhoneIcon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {faculty.phone}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
