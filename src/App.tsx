/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Athlete, Signal, AttentionItem, CheckInSubmission } from './types';
import { INITIAL_ATHLETES, INITIAL_SIGNALS, INITIAL_ATTENTION_ITEMS } from './data/mockData';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { MobileNav } from './components/layout/MobileNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { AthleteProfileView } from './components/athlete/AthleteProfileView';
import { AICoachView } from './components/ai/AICoachView';
import { AthleteCheckInView } from './components/checkin/AthleteCheckInView';
import { CommandPalette } from './components/common/CommandPalette';
import { ArchitectureModal } from './components/common/ArchitectureModal';
import { ToastContainer, ToastMessage } from './components/common/Toast';

export default function App() {
  // Navigation State
  const [currentRoute, setCurrentRoute] = useState<string>('/dashboard');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('ATH001');
  const [aiInitialQuery, setAiInitialQuery] = useState<string>('');

  // Modals & Popovers
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Centralized Application State
  const [athletes, setAthletes] = useState<Athlete[]>(INITIAL_ATHLETES);
  const [signals, setSignals] = useState<Signal[]>(INITIAL_SIGNALS);
  const [attentionItems, setAttentionItems] = useState<AttentionItem[]>(INITIAL_ATTENTION_ITEMS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Add toast helper
  const addToast = (type: 'success' | 'alert' | 'info', title: string, description?: string) => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    setToasts(prev => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Keyboard shortcut for Command Palette (⌘K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle URL hash routing if present
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('/athletes/')) {
        const id = hash.replace('/athletes/', '');
        if (id) {
          setSelectedAthleteId(id);
          setCurrentRoute(`/athletes/${id}`);
        }
      } else if (hash === '/dashboard' || hash === '/ai-coach' || hash === '/check-in') {
        setCurrentRoute(hash);
      }
    };

    window.addEventListener('hashchange', handleHash);
    if (window.location.hash) {
      handleHash();
    }
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (route: string) => {
    setIsMobileMenuOpen(false);
    if (route.startsWith('/athletes/')) {
      const id = route.split('/').pop() || 'ATH001';
      setSelectedAthleteId(id);
      setCurrentRoute(`/athletes/${id}`);
      window.location.hash = `/athletes/${id}`;
    } else {
      setCurrentRoute(route);
      window.location.hash = route;
    }
  };

  const handleSelectAthlete = (athleteId: string) => {
    setSelectedAthleteId(athleteId);
    handleNavigate(`/athletes/${athleteId}`);
  };

  const handleAskAIAboutQuery = (query: string) => {
    setAiInitialQuery(query);
    handleNavigate('/ai-coach');
  };

  // Update athlete when check-in is submitted
  const handleCheckInSubmit = (submission: CheckInSubmission) => {
    setAthletes(prev =>
      prev.map(a => {
        if (a.id === submission.athleteId) {
          const oldReadiness = a.readiness;
          const newReadiness = submission.computedReadiness;
          const delta = newReadiness - oldReadiness;
          const newStatus = newReadiness >= 75 ? 'stable' : newReadiness >= 65 ? 'monitor' : 'attention';

          return {
            ...a,
            readiness: newReadiness,
            readinessDelta: delta,
            fatigue: submission.fatigue,
            sleepHours: Number((submission.sleepQuality * 0.9).toFixed(1)),
            status: newStatus,
            lastCheckIn: 'Just now',
            timeline: [
              {
                time: 'Just now',
                title: 'Morning check-in submitted',
                description: `Readiness ${newReadiness}, Fatigue ${submission.fatigue}/10, Soreness ${submission.soreness}/10`,
                type: 'checkin',
              },
              ...a.timeline,
            ],
          };
        }
        return a;
      })
    );

    // If Marcus Vance or athlete improved, update attention items
    if (submission.computedReadiness >= 75) {
      setAttentionItems(prev => prev.filter(item => item.athleteId !== submission.athleteId));
    }

    addToast(
      'success',
      'Check-in Recorded',
      `Updated ${submission.athleteId} readiness to ${submission.computedReadiness}`
    );
  };

  // Find currently active athlete
  const activeAthlete =
    athletes.find(a => a.id === selectedAthleteId) || athletes[0];

  // Dynamic Page Title
  const getPageTitle = () => {
    if (currentRoute === '/dashboard') return "Today's Team Status";
    if (currentRoute.startsWith('/athletes')) return `${activeAthlete.name} (${activeAthlete.id})`;
    if (currentRoute === '/ai-coach') return 'ATHLETEOS AI Coach';
    if (currentRoute === '/check-in') return 'Athlete Daily Check-in';
    return 'Performance Intelligence';
  };

  return (
    <div className="flex h-screen bg-[#070B14] text-[#F4F7FB] overflow-hidden antialiased">
      {/* 1. Desktop & Tablet Sidebar */}
      <div className="hidden md:flex shrink-0">
        <Sidebar
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onOpenArchitecture={() => setIsArchitectureOpen(true)}
          selectedAthleteId={selectedAthleteId}
          notificationCount={attentionItems.length}
        />
      </div>

      {/* Mobile Drawer (When hamburger menu is pressed) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 h-full bg-[#0D1422] border-r border-[#182337] shadow-2xl">
            <Sidebar
              currentRoute={currentRoute}
              onNavigate={handleNavigate}
              onOpenArchitecture={() => {
                setIsMobileMenuOpen(false);
                setIsArchitectureOpen(true);
              }}
              selectedAthleteId={selectedAthleteId}
              notificationCount={attentionItems.length}
            />
          </div>
        </div>
      )}

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Command Bar */}
        <TopBar
          title={getPageTitle()}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenAI={() => handleNavigate('/ai-coach')}
          onOpenArchitecture={() => setIsArchitectureOpen(true)}
          onSelectAthlete={handleSelectAthlete}
          signals={signals}
          attentionItems={attentionItems}
        />

        {/* Viewport Scrollable Content Container */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 pb-20 md:pb-8">
          {/* SCREEN 1: COACH DASHBOARD */}
          {currentRoute === '/dashboard' && (
            <DashboardView
              athletes={athletes}
              signals={signals}
              attentionItems={attentionItems}
              onSelectAthlete={handleSelectAthlete}
              onOpenAI={() => handleNavigate('/ai-coach')}
            />
          )}

          {/* SCREEN 2: ATHLETE PROFILE */}
          {currentRoute.startsWith('/athletes') && (
            <AthleteProfileView
              athlete={activeAthlete}
              allAthletes={athletes}
              onSelectAthlete={handleSelectAthlete}
              onAskAI={handleAskAIAboutQuery}
              onBackToDashboard={() => handleNavigate('/dashboard')}
            />
          )}

          {/* SCREEN 3: ATHLETEOS AI */}
          {currentRoute === '/ai-coach' && (
            <AICoachView
              athletes={athletes}
              initialQuery={aiInitialQuery}
              onNavigate={handleNavigate}
              onSelectAthlete={handleSelectAthlete}
            />
          )}

          {/* SCREEN 4: ATHLETE CHECK-IN */}
          {currentRoute === '/check-in' && (
            <AthleteCheckInView
              athletes={athletes}
              selectedAthleteId={selectedAthleteId}
              onCheckInSubmit={handleCheckInSubmit}
              onBackToDashboard={() => handleNavigate('/dashboard')}
            />
          )}
        </main>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileNav
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        selectedAthleteId={selectedAthleteId}
      />

      {/* 4. Command Palette (Search modal, ⌘K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        athletes={athletes}
        signals={signals}
        onSelectAthlete={handleSelectAthlete}
        onSelectRoute={handleNavigate}
      />

      {/* 5. System Intelligence Pipeline Architecture Modal */}
      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

      {/* 6. Toast Notification Manager */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
