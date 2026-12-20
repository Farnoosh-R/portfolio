
import { Link } from "react-router-dom";
import { LuArrowUpLeft } from "react-icons/lu";

const ProjectTypeCard = ({ plan }) => {
  const Icon = plan.icon;

  return (
    <Link
      to={`/start-project/${plan.id}`}
      className="group flex flex-col justify-between rounded-3xl border border-[var(--color-secondary)]/30 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-glow)] hover:shadow-xl"
    >
      <div>
        {/* Project Icon */}
        {Icon && (
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-glow)]/20 transition-all duration-300 group-hover:bg-[var(--color-glow)]">
            <Icon
              size={27}
              className="text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        )}

        {/* Project Title */}
        <h3 className="mb-3 text-lg font-bold text-[var(--color-primary)]">
          {plan.title}
        </h3>

        {/* Project Description */}
        <p className="text-sm leading-7 text-gray-500">
          {plan.description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
        <span className="text-sm font-medium text-[var(--color-primary)]">
          مشاهده جزئیات
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-light)] transition-all duration-300 group-hover:bg-[var(--color-glow)]">
          <LuArrowUpLeft
            size={20}
            className="text-[var(--color-primary)] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </div>
    </Link>
  );
};

export default ProjectTypeCard;
