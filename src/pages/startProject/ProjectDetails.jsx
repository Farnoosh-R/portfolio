
import { Link, useParams } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

import { projectPlans } from "./projectPlans";
import ProjectInfo from "./components/ProjectInfo";
import ProjectRequestForm from "./components/ProjectRequestForm";

const ProjectDetails = () => {
  const { type } = useParams();

  const plan = projectPlans[type];

  if (!plan) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-light)] px-5">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-[var(--color-primary)]">
            صفحه موردنظر پیدا نشد!
          </h1>

          <Link
            to="/start-project"
            className="text-sm text-[var(--color-primary)] underline"
          >
            بازگشت به انتخاب نوع پروژه
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page min-h-screen bg-[var(--color-light)] px-5 mb-20">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/start-project"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 transition hover:text-[var(--color-primary)]"
        >
          <LuArrowRight size={18} />
          بازگشت به انتخاب نوع پروژه
        </Link>

        <ProjectInfo plan={plan} />

        <ProjectRequestForm plan={plan} />
      </div>
    </main>
  );
};

export default ProjectDetails;
