import * as Icons from "lucide-react";
import BentoTile from "./BentoTile";
import ProgressBar from "./ProgressBar";
import type { Course } from "@/lib/supabase";

export default function CourseCard({ course }: { course: Course }) {
  const IconComp =
    (Icons as Record<string, any>)[course.icon_name] || Icons.BookOpen;

  return (
    <BentoTile>
      <div className="flex items-center gap-2 text-accent">
        <IconComp size={20} />
      </div>
      <h3 className="mt-3 font-medium">{course.title}</h3>
      <p className="text-xs text-zinc-400">{course.progress}% complete</p>
      <ProgressBar value={course.progress} />
    </BentoTile>
  );
}
