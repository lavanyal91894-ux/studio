"use client";

import { useState } from "react";
import Image from "next/image";
import type { Goal, Habit, Appointment } from "@/lib/data";
import {
  initialGoals,
  initialHabits,
  initialAppointments,
} from "@/lib/data";
import PageHeader from "@/app/components/dashboard/page-header";
import GoalCard from "@/app/components/dashboard/goal-card";
import HabitCard from "@/app/components/dashboard/habit-card";
import AppointmentCard from "@/app/components/dashboard/appointment-card";
import InsightsCard from "@/app/components/dashboard/insights-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Dashboard() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [appointments] = useState<Appointment[]>(initialAppointments);

  const backgroundImage = PlaceHolderImages.find(img => img.id === 'background-1');

  const handleToggleGoal = (id: string) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const handleAddGoal = (text: string, deadline: 'Daily' | 'Weekly') => {
    const newGoal: Goal = {
      id: `g${Date.now()}`,
      text,
      deadline,
      completed: false,
    };
    setGoals([newGoal, ...goals]);
  };

  const handleToggleHabit = (id: string) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id === id) {
          const completed = !habit.completedToday;
          const streak = completed
            ? habit.streak + 1
            : habit.streak > 0
            ? habit.streak - 1
            : 0;
          return { ...habit, completedToday: completed, streak };
        }
        return habit;
      })
    );
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <PageHeader />
      <main className="flex flex-1 flex-col relative">
        {backgroundImage && (
          <>
            <Image
              src={backgroundImage.imageUrl}
              alt={backgroundImage.description}
              fill
              className="object-cover -z-10"
              data-ai-hint={backgroundImage.imageHint}
            />
            <div className="absolute inset-0 bg-background/60 -z-10" />
          </>
        )}
        <div className="flex-1 flex flex-col gap-4 p-4 sm:p-6 md:gap-8 md:p-8 z-0">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
            <HabitCard habits={habits} onToggleHabit={handleToggleHabit} />
            <GoalCard goals={goals} onToggleGoal={handleToggleGoal} onAddGoal={handleAddGoal} />
            <AppointmentCard appointments={appointments} />
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-8">
            <InsightsCard goals={goals} habits={habits} appointments={appointments} />
          </div>
        </div>
      </main>
    </div>
  );
}
