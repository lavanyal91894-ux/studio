"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";
import type { Appointment } from "@/lib/data";

interface AppointmentCardProps {
  appointments: Appointment[];
}

export default function AppointmentCard({ appointments }: AppointmentCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <CalendarDays className="h-6 w-6 text-accent" />
          <div>
            <CardTitle>Upcoming</CardTitle>
            <CardDescription>Your scheduled appointments.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {appointments.map((appointment) => (
            <li key={appointment.id} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-accent" />
              <div className="flex-grow">
                <p className="font-semibold">{appointment.title}</p>
                <p className="text-sm text-muted-foreground">{appointment.time}</p>
                <p className="text-sm text-muted-foreground">{appointment.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
