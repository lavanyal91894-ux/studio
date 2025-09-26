"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { GoalForm } from './goal-form';
import { Plus, Target } from "lucide-react";
import type { Goal } from "@/lib/data";
import { cn } from '@/lib/utils';

interface GoalCardProps {
  goals: Goal[];
  onToggleGoal: (id: string) => void;
  onAddGoal: (text: string, deadline: 'Daily' | 'Weekly') => void;
}

export default function GoalCard({ goals, onToggleGoal, onAddGoal }: GoalCardProps) {
  const [open, setOpen] = useState(false);

  const handleGoalCreated = (text: string, deadline: 'Daily' | 'Weekly') => {
    onAddGoal(text, deadline);
    setOpen(false);
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Target className="h-6 w-6 text-accent" />
          <div>
            <CardTitle>Goals</CardTitle>
            <CardDescription>Your daily and weekly objectives.</CardDescription>
          </div>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost">
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Goal</DialogTitle>
            </DialogHeader>
            <GoalForm onGoalCreate={handleGoalCreated} />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {goals.length > 0 ? goals.map((goal) => (
            <li key={goal.id} className="flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-secondary/50">
              <Checkbox
                id={`goal-${goal.id}`}
                checked={goal.completed}
                onCheckedChange={() => onToggleGoal(goal.id)}
                aria-label={goal.text}
              />
              <label
                htmlFor={`goal-${goal.id}`}
                className={cn(
                  "flex-1 text-sm font-medium leading-none cursor-pointer",
                  goal.completed ? "line-through text-muted-foreground" : ""
                )}
              >
                {goal.text}
              </label>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-md">{goal.deadline}</span>
            </li>
          )) : (
            <p className="text-sm text-center text-muted-foreground pt-4">No goals yet. Add one to get started!</p>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}
