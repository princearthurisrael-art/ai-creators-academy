import { INSTRUCTORS } from '../data/academyData';

export function InstructorsSection() {
  return (
    <section
      id="instructors"
      className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0F1722] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
            Instructors
          </p>
          <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Learn directly from working creators &amp; practitioners
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Every curriculum track is designed by instructors who use these workflows on real
            client and studio projects every week.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {INSTRUCTORS.map((instructor) => (
            <div
              key={instructor.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 dark:border-slate-700/70 dark:bg-[#17202F]"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 font-display text-lg font-bold text-white">
                    {instructor.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {instructor.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {instructor.role}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs font-semibold text-purple-600 dark:text-fuchsia-400">
                  {instructor.specialty}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {instructor.bio}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700/60 dark:text-slate-400 tabular-nums">
                <span>{instructor.coursesCount} courses</span>
                <span>{instructor.studentsCount} students</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
