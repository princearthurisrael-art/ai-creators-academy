import { useEffect, useState } from 'react';
import { AbaCityGame } from './components/AbaCityGame';
import { AboutSection } from './components/AboutSection';
import { AdminPanelModal } from './components/AdminPanelModal';
import { CoursesSection } from './components/CoursesSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstructorsSection } from './components/InstructorsSection';
import {
  CartDrawer,
  CourseSyllabusModal,
  SignInModal,
  WatchDemoModal,
} from './components/Modals';
import { OfferingsSection } from './components/OfferingsSection';
import { PromptVaultSection } from './components/PromptVaultSection';
import { ResourcesSection } from './components/ResourcesSection';
import { VisualShowcaseSection } from './components/VisualShowcaseSection';
import { useAuth } from './context/AuthContext';
import { Course, COURSES } from './data/academyData';

const STORAGE_THEME_KEY = 'aca_theme';
const STORAGE_CART_KEY = 'aca_cart_ids';

export default function App() {
  const {
    user,
    profile,
    paymentRequest,
    isAdmin,
    hasAccess,
    hasPendingPayment,
    submitPaymentProof,
    toggleLessonComplete,
  } = useAuth();

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [cartIds, setCartIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [demoOpen, setDemoOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [activeView, setActiveView] = useState<'academy' | 'game'>('academy');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartIds));
    } catch {
      // Ignore storage errors
    }
  }, [cartIds]);

  const toggleCart = (courseId: string) => {
    setCartIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const completedLessons = profile?.completedLessons ?? [];
  const signedInLabel = user
    ? profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Account'
    : null;
  const cartCourses = COURSES.filter((course) => cartIds.includes(course.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0F1722] dark:text-slate-100 transition-colors">
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
        signedInUser={signedInLabel}
        isAdmin={isAdmin}
        onOpenAdmin={() => setAdminOpen(true)}
        activeView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {activeView === 'game' ? (
        <main>
          <AbaCityGame
            hasAccess={hasAccess}
            hasPendingPayment={hasPendingPayment}
            onBackToAcademy={() => {
              setActiveView('academy');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenSignIn={() => setSignInOpen(true)}
            onOpenPayment={() => setCartOpen(true)}
          />
        </main>
      ) : (
        <main>
          <Hero onWatchDemo={() => setDemoOpen(true)} />
          <OfferingsSection />
          <CoursesSection
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            cartIds={cartIds}
            onToggleCart={toggleCart}
            onPreviewCourse={(course) => setPreviewCourse(course)}
            onOpenPayment={() => setCartOpen(true)}
            hasAccess={hasAccess}
            hasPendingPayment={hasPendingPayment}
            completedLessons={completedLessons}
          />
          <VisualShowcaseSection />
          <ResourcesSection />
          <PromptVaultSection
            hasAccess={hasAccess}
            onOpenPayment={() => setCartOpen(true)}
          />
          <InstructorsSection />
          <AboutSection />
          <FAQSection />
        </main>
      )}

      <Footer />

      <WatchDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      <CourseSyllabusModal
        course={previewCourse}
        inCart={previewCourse ? cartIds.includes(previewCourse.id) : false}
        hasAccess={hasAccess}
        completedLessons={completedLessons}
        onToggleLesson={(lessonId) => void toggleLessonComplete(lessonId)}
        onToggleCart={toggleCart}
        onOpenPayment={() => setCartOpen(true)}
        onClose={() => setPreviewCourse(null)}
      />
      <CartDrawer
        open={cartOpen}
        courses={cartCourses}
        onRemove={toggleCart}
        onClose={() => setCartOpen(false)}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        paymentRequest={paymentRequest}
        hasAccess={hasAccess}
        onSubmitPayment={submitPaymentProof}
      />
      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onOpenAdmin={() => setAdminOpen(true)}
      />
      <AdminPanelModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
