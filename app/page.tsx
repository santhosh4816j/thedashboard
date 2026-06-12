import { Suspense } from "react";
import Sidebar from "./components/Sidebar";
import BentoGrid from "./components/BentoGrid";
import HeroTile from "./components/HeroTile";
import ActivityTile from "./components/ActivityTile";
import CoursesList from "./components/CoursesList";
import CoursesSkeleton from "./components/CoursesSkeleton";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-bg pb-16 md:pb-0">
      <Sidebar />
      <div className="flex-1">
        <BentoGrid>
          <HeroTile name="Alex" streak={5} />
          <Suspense fallback={<CoursesSkeleton />}>
            <CoursesList />
          </Suspense>
          <ActivityTile />
        </BentoGrid>
      </div>
    </main>
  );
}
