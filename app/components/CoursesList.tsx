import { getSupabase, Course } from "@/lib/supabase";
import CourseCard from "./CourseCard";

const fallbackCourses: Course[] = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: "" },
  { id: "2", title: "UI Animation Basics", progress: 40, icon_name: "Sparkles", created_at: "" },
  { id: "3", title: "Database Design 101", progress: 90, icon_name: "Database", created_at: "" },
];

export default async function CoursesList() {
  const supabase = getSupabase();

  if (!supabase) {
    return (
      <>
        {fallbackCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </>
    );
  }

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error || !data) {
    return (
      <div className="rounded-2xl bg-panel border border-white/5 p-5 text-sm text-zinc-400 md:col-span-2">
        Could not load courses right now. Showing sample data instead.
        {fallbackCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    );
  }

  return (
    <>
      {data.map((course) => (
        <CourseCard key={course.id} course={course as Course} />
      ))}
    </>
  );
}
