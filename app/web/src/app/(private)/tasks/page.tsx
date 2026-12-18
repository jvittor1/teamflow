import { Suspense } from "react";

import { TasksBoard } from "@/components/tasks/tasks-board";
import TasksLoading from "./loading";

export default function Tasks() {
  // useSearchParams exige Suspense no Next.js
  return (
    <Suspense fallback={<TasksLoading />}>
      <TasksBoard />
    </Suspense>
  );
}
