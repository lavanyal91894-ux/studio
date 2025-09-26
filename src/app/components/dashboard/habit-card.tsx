"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Repeat, GlassWater, BrainCircuit, Dumbbell, Check } from "lucide-react";
import type { Habit } from "@/lib/data";
import { cn } from "@/lib/utils";

interface HabitCardProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
}

const habitIcons: { [key: string]: React.ReactNode } = {
  'Drink 8 glasses of water': <GlassWater className="h-5 w-5" />,
  'Meditate for 10 minutes': <BrainCircuit className="h-5 w-5" />,
  '30 minutes of exercise': <Dumbbell className="h-5 w-5" />,
};

export default function HabitCard({ habits, onToggleHabit }: HabitCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Repeat className="h-6 w-6 text-accent" />
          <div>
            <CardTitle>Habit Tracker</CardTitle>
            <CardDescription>Stay consistent with your routines.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {habits.map((habit) => (
            <li key={habit.id} className="flex items-center justify-between p-3 rounded-lg transition-colors bg-background hover:bg-secondary/50">
              <div className="flex items-center gap-4">
                <div className="text-accent">
                  {habitIcons[habit.text] || <Check className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{habit.text}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Flame className={cn("h-3 w-3", habit.streak > 0 ? 'text-amber-500' : 'text-muted-foreground')} />
                    <span>{habit.streak} day streak</span>
                  </div>
                </div>
              </div>
              <Button
                size="icon"
                variant={habit.completedToday ? "default" : "outline"}
                onClick={() => onToggleHabit(habit.id)}
                className={cn("w-9 h-9 shrink-0", habit.completedToday ? 'bg-primary text-primary-foreground' : 'border-primary text-primary hover:bg-primary/10')}
                aria-label={`Mark ${habit.text} as ${habit.completedToday ? 'incomplete' : 'complete'}`}
              >
                <Check className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
