import React from "react";
import Link from "next/link";
import { AttendanceTrackerCard } from "@/components/vectormotion/blocks/education/attendance-tracker-card";
import { CourseProgressCard } from "@/components/vectormotion/blocks/education/course-progress-card";
import { GradeOverviewCard } from "@/components/vectormotion/blocks/education/grade-overview-card";
import { ExamAnalysisCard } from "@/components/vectormotion/blocks/education/exam-analysis-card";
import { EnrollmentStatsCard } from "@/components/vectormotion/blocks/education/enrollment-stats-card";
import { ViewAllCard } from "@/components/vectormotion/blocks/view-all-card";

export const EducationBlockSection: React.FC = () => {
  return (
    <section className="w-full">
      <div className="flex gap-6 py-6 w-full border-b-2 justify-between">
        <h2 className="text-2xl">Education</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        <Link href="/docs/education/attendance-tracker-card">
          <AttendanceTrackerCard className="w-full h-90" />
        </Link>
        <Link href="/docs/education/course-progress-card">
          <CourseProgressCard className="w-full h-90" />
        </Link>
        <Link href="/docs/education/grade-overview-card">
          <GradeOverviewCard className="w-full h-90" />
        </Link>
        <Link href="/docs/education/exam-analysis-card">
          <ExamAnalysisCard className="w-full h-90" />
        </Link>
        <Link href="/docs/education/enrollment-stats-card">
          <EnrollmentStatsCard className="w-full h-90" />
        </Link>
        <ViewAllCard
          className="w-full h-90"
          industry="Education"
          docsLink="/blocks/education"
        />
      </div>
    </section>
  );
}
