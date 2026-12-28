import { useMemo, useState } from 'react';
import { BookOpen, Check, CheckCircle2, Clock, Play, ShoppingCart } from 'lucide-react';
import { Course, COURSES, PAYMENT_INFO } from '../data/academyData';
import { SafeImage } from './SafeImage';

interface CoursesSectionProps {
  searchQuery: string;
  onClearSearch: () => void;
  cartIds: string[];
  onToggleCart: (courseId: string) => void;
  onPreviewCourse: (course: Course) => void;
  onOpenPayment: () => void;
  hasAccess: boolean;
  hasPendingPayment: boolean;
  completedLessons: string[];
}

const CATEGORIES = [
  'All Courses',
  'Beginner',
  'Web & Design',
  'Image & Video',
  'Prompt Engineering',
  'AI Business',
  'Professional',
] as const;

type FilterTab = (typeof CATEGORIES)[number];

export function CoursesSection({
  searchQuery,
  onClearSearch,
  cartIds,
  onToggleCart,
  onPreviewCourse,
  onOpenPayment,
  hasAccess,
  hasPendingPayment,
  completedLessons,
}: CoursesSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All Courses');

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (activeTab === 'Beginner' && course.level !== 'Beginner') return false;
      if (activeTab === 'Professional' && course.level !== 'Professional') return false;
      if (
        (activeTab === 'Web & Design' ||
          activeTab === 'Image & Video' ||
          activeTab === 'Prompt Engineering' ||
          activeTab === 'AI Business') &&
        course.category !== activeTab
      ) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.level.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  return (
    <section
      id="courses"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#131B28] transition-colors"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              Featured Courses
            </p>
            <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Courses for beginners and working professionals
            </h2>
          </div>

          {searchQuery.trim() && (
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span>
                Showing results for <strong className="text-slate-900 dark:text-white">&ldquo;{searchQuery}&rdquo;</strong>
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="font-medium text-fuchsia-600 hover:underline dark:text-fuchsia-400"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* All-Access ₦2,000 Pass Banner */}
        {hasAccess ? (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-emerald-500/35 bg-emerald-50 p-5 sm:flex-row sm:items-center sm:justify-between dark:bg-emerald-500/10">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  All Courses Unlocked — Ready to Learn
                </p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                  Your {PAYMENT_INFO.formattedAmount} All-Access Pass is active. Click{' '}
                  <strong className="text-slate-900 dark:text-white">Start Learning</strong> on any
                  course below to begin your lessons immediately.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPayment}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-emerald-600/30 bg-white px-4 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-[#0F1722] dark:text-emerald-300 dark:hover:bg-[#182232] transition-colors whitespace-nowrap"
            >
              Receipt &amp; Access
            </button>
          </div>
        ) : hasPendingPayment ? (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-amber-500/35 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between dark:bg-amber-500/10">
            <div>
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Payment Submitted — Awaiting Approval
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Your {PAYMENT_INFO.formattedAmount} transfer request is in our approval queue. Once
                we verify your payment in OPay, every course unlocks automatically on your account.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPayment}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 text-sm font-semibold text-white shadow-sm hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap"
            >
              View Payment Status
            </button>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-purple-200 bg-purple-50/80 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-fuchsia-500/30 dark:bg-[#1D1836]">
            <div>
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                One-Time {PAYMENT_INFO.formattedAmount} All-Access Pass
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Sign in with your email, pay {PAYMENT_INFO.formattedAmount} once via{' '}
                {PAYMENT_INFO.bankName}, and submit your transfer details. Once approved,{' '}
                <strong className="text-slate-900 dark:text-white">every course unlocks</strong> on
                your account.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPayment}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 text-sm font-semibold text-white shadow-sm hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap"
            >
              Pay {PAYMENT_INFO.formattedAmount} for Access
            </button>
          </div>
        )}

        {/* Interactive filter bar + honest count */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter courses" className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#1E2736] dark:text-slate-300 dark:hover:bg-[#263245]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            Showing {filteredCourses.length} of {COURSES.length} courses
          </p>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-12 text-center dark:border-slate-700 dark:bg-[#1A2433]">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              No courses found matching your search
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try another keyword or reset your filters to view all courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All Courses');
                onClearSearch();
              }}
              className="mt-5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const inCart = cartIds.includes(course.id);
              const allCourseLessons = course.modules.flatMap((m) => m.lessons);
              const doneCount = allCourseLessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;

              const courseNum = String(COURSES.findIndex((c) => c.id === course.id) + 1).padStart(
                2,
                '0'
              );

              return (
                <article
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-700/70 dark:bg-[#1B2433] transition-colors hover:border-slate-300 dark:hover:border-slate-600"
                >
                  <button
                    type="button"
                    onClick={() => onPreviewCourse(course)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800 text-left"
                  >
                    <SafeImage
                      src={course.image}
                      alt={course.imageAlt}
                      fallbackTitle={course.title}
                      dark
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="truncate">
                        <span className="font-mono tabular-nums text-slate-400 dark:text-slate-500">
                          {courseNum}
                        </span>{' '}
                        · {course.level} · {course.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
                        <BookOpen className="w-3.5 h-3.5 text-fuchsia-600 dark:text-fuchsia-400" aria-hidden="true" />
                        {course.rating}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      <button
                        type="button"
                        onClick={() => onPreviewCourse(course)}
                        className="text-left hover:text-purple-600 dark:hover:text-fuchsia-400 transition-colors"
                      >
                        {course.title}
                      </button>
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {course.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>By {course.instructor}</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {course.lessonCount} lessons · {course.duration}
                      </span>
                    </div>

                    {hasAccess && allCourseLessons.length > 0 && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>Progress</span>
                          <span className="font-mono tabular-nums">
                            {doneCount}/{allCourseLessons.length} lessons
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                          <div
                            className="h-full bg-emerald-500 transition-all"
                            style={{
                              width: `${(doneCount / allCourseLessons.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                      <div>
                        {hasAccess ? (
                          <>
                            <span className="font-display text-base font-bold text-emerald-600 dark:text-emerald-400">
                              Unlocked
                            </span>
                            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                              Full Access
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                              {PAYMENT_INFO.formattedAmount}
                            </span>
                            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                              All-Access Pass
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {hasAccess ? (
                          <button
                            type="button"
                            onClick={() => onPreviewCourse(course)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
                          >
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            Start Learning
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => onPreviewCourse(course)}
                              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700/70 transition-colors whitespace-nowrap shrink-0"
                            >
                              Syllabus
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (!inCart) onToggleCart(course.id);
                                onOpenPayment();
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3.5 py-2 text-xs font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 transition-all whitespace-nowrap shrink-0"
                            >
                              {inCart ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Pay {PAYMENT_INFO.formattedAmount}
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                  Get Access
                                </>
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
