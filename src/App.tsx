import { useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { PortfolioProvider, usePortfolio } from './hooks/usePortfolioStore';
import { useLenisSync } from './hooks/useLenisSync';
import { Header } from './components/sections/Header';
import { HeroSignalStage } from './components/three/HeroSignalStage';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { ProjectDialog } from './components/modals/ProjectDialog';
import { ResumeDialog } from './components/modals/ResumeDialog';
import { ShortcutsDialog } from './components/modals/ShortcutsDialog';
import { CommandPaletteModal } from './components/modals/CommandPaletteModal';
import { Toast } from './components/ui/Toast';

const NUMBER_SECTIONS: Record<string, string> = {
    '0': '#home',
    '1': '#about',
    '2': '#work',
    '3': '#skills',
    '4': '#experience',
    '5': '#contact',
};

const CHORD_SECTIONS: Record<string, string> = {
    h: '#home',
    a: '#about',
    w: '#work',
    p: '#work',
    s: '#skills',
    e: '#experience',
    c: '#contact',
};

function PortfolioShell() {
    useLenisSync();

    const {
        openProject,
        resumeOpen,
        commandOpen,
        shortcutsOpen,
        setCommandOpen,
        setResumeOpen,
        setShortcutsOpen,
        toggleTheme,
        cyclePalette,
        toggleViewMode,
        scrollToTarget,
        triggerHaptic,
    } = usePortfolio();

    const chordPrefixRef = useRef<number>(0);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                triggerHaptic(10);
                setCommandOpen(!commandOpen);
                return;
            }

            const target = e.target as HTMLElement | null;
            const isEditable =
                target &&
                (target.tagName === 'INPUT' ||
                    target.tagName === 'TEXTAREA' ||
                    target.tagName === 'SELECT' ||
                    target.isContentEditable);

            if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;
            if (openProject || resumeOpen || commandOpen || shortcutsOpen) return;

            const key = e.key.toLowerCase();
            const now = Date.now();

            if (chordPrefixRef.current && now - chordPrefixRef.current < 900) {
                const chordTarget = CHORD_SECTIONS[key];
                chordPrefixRef.current = 0;
                if (chordTarget) {
                    e.preventDefault();
                    triggerHaptic(10);
                    scrollToTarget(chordTarget);
                    return;
                }
            }

            if (key === 'g') {
                chordPrefixRef.current = now;
                return;
            }

            if (NUMBER_SECTIONS[e.key]) {
                e.preventDefault();
                triggerHaptic(10);
                scrollToTarget(NUMBER_SECTIONS[e.key]);
                return;
            }

            if (key === 'v') {
                e.preventDefault();
                toggleViewMode();
            } else if (key === 't') {
                e.preventDefault();
                toggleTheme();
            } else if (key === 'p') {
                e.preventDefault();
                cyclePalette();
            } else if (key === 'r') {
                e.preventDefault();
                setResumeOpen(true);
            } else if (e.key === '?') {
                e.preventDefault();
                setShortcutsOpen(true);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [
        commandOpen,
        cyclePalette,
        openProject,
        resumeOpen,
        scrollToTarget,
        setCommandOpen,
        setResumeOpen,
        setShortcutsOpen,
        shortcutsOpen,
        toggleTheme,
        toggleViewMode,
        triggerHaptic,
    ]);

    return (
        <>
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>

            <Header />

            <HeroSignalStage />

            <main id="main-content" className="relative z-10">
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <SkillsSection />
                <ExperienceSection />
                <ContactSection />
            </main>

            <Footer />

            <ProjectDialog />
            <ResumeDialog />
            <ShortcutsDialog />
            <CommandPaletteModal />
            <Toast />
        </>
    );
}

export function App() {
    return (
        <MotionConfig reducedMotion="user">
            <PortfolioProvider>
                <PortfolioShell />
            </PortfolioProvider>
        </MotionConfig>
    );
}

export default App;
