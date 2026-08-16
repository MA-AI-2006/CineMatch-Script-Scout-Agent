'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import AppShell, { NavView } from '@/components/layout/AppShell';
import LandingView from '@/components/views/LandingView';
import DashboardView from '@/components/views/DashboardView';
import NewAnalysisView from '@/components/views/NewAnalysisView';
import AnalysisProgressView from '@/components/views/AnalysisProgressView';
import ReportView from '@/components/views/ReportView';
import MarketIntelligenceView from '@/components/views/MarketIntelligenceView';
import SimilarFilmsView from '@/components/views/SimilarFilmsView';
import CastingIntelligenceView from '@/components/views/CastingIntelligenceView';
import ResearchSourcesView from '@/components/views/ResearchSourcesView';
import ReportsView from '@/components/views/ReportsView';
import MyProjectsView from '@/components/views/MyProjectsView';
import MCPConnectorsView from '@/components/views/MCPConnectorsView';
import ComplianceView from '@/components/views/ComplianceView';
import SettingsView from '@/components/views/SettingsView';
import AuthModal from '@/components/auth/AuthModal';
import LoginView from '@/components/auth/LoginView';

import { FilmProject, CineMatchReport } from '@/types/cinematch';
import { SAMPLE_PROJECTS, SAMPLE_REPORTS, SAMPLE_REPORTS_LIST } from '@/services/sampleData';
import { LIVE_MARKET_SIGNALS } from '@/services/research';
import { 
  getFirebaseAuth, 
  onAuthChange, 
  signOutUser, 
  saveProjectToFirestore, 
  getProjectsFromFirestore, 
  saveReportToFirestore, 
  getReportsFromFirestore,
  AuthUser 
} from '@/services/firebase';
import { User } from 'firebase/auth';

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function Home() {
  const isMounted = useIsMounted();
  const [currentView, setCurrentView] = useState<NavView>('dashboard');
  const [currentUser, setCurrentUser] = useState<User | AuthUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Slates and Reports State
  const [projects, setProjects] = useState<FilmProject[]>(SAMPLE_PROJECTS);
  const [reports, setReports] = useState<CineMatchReport[]>(SAMPLE_REPORTS_LIST);
  
  // Active Project being analyzed or inspected
  const [activeProject, setActiveProject] = useState<FilmProject | null>(null);
  const [activeReport, setActiveReport] = useState<CineMatchReport | null>(SAMPLE_REPORTS_LIST[0] || null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Initialize Client & Auth listener on mount
  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      setCurrentUser(user);

      // Load cached slate
      try {
        const savedProjects = localStorage.getItem('cinematch_projects');
        if (savedProjects) {
          setProjects(JSON.parse(savedProjects));
        }
        const savedReports = localStorage.getItem('cinematch_reports');
        if (savedReports) {
          setReports(JSON.parse(savedReports));
        }
      } catch (e) {
        console.warn('Error reading local cache:', e);
      }

      if (user) {
        try {
          const cloudProjects = await getProjectsFromFirestore(user.uid);
          if (cloudProjects.length > 0) {
            setProjects(cloudProjects);
          }
          const cloudReports = await getReportsFromFirestore(user.uid);
          if (cloudReports.length > 0) {
            setReports(cloudReports);
          }
        } catch (err) {
          console.warn('Could not sync Firestore data, using cached slate:', err);
        }
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Save projects to localStorage cache whenever changed
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cinematch_projects', JSON.stringify(projects));
    }
  }, [projects]);

  // Save reports to localStorage cache whenever changed
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cinematch_reports', JSON.stringify(reports));
    }
  }, [reports]);

  // Handlers
  const handleSignOut = async () => {
    await signOutUser();
    setCurrentUser(null);
  };

  const handleStartNewAnalysis = () => {
    setActiveProject(null);
    setCurrentView('new-analysis');
  };

  const handleRunAnalysis = (project: FilmProject) => {
    setActiveProject(project);
    setIsAnalyzing(true);
    setCurrentView('new-analysis');
  };

  const handleAnalysisComplete = async (streamedReport?: CineMatchReport) => {
    setIsAnalyzing(false);
    const reportToUse = streamedReport || activeReport || SAMPLE_REPORTS_LIST[0];
    if (reportToUse) {
      setActiveReport(reportToUse);
      setReports(prev => [reportToUse, ...prev.filter(r => r.id !== reportToUse.id)]);
      if (activeProject) {
        const updatedProject: FilmProject = {
          ...activeProject,
          status: 'Completed',
          marketScore: reportToUse.marketViabilityScore,
          reportId: reportToUse.id,
          updatedAt: new Date().toISOString().split('T')[0]
        };
        setActiveProject(updatedProject);
        setProjects(prev => [updatedProject, ...prev.filter(p => p.id !== updatedProject.id)]);
        if (currentUser) {
          try {
            await saveProjectToFirestore(currentUser.uid, updatedProject);
            await saveReportToFirestore(currentUser.uid, reportToUse);
          } catch (err) {
            console.warn('Failed to save to Firestore:', err);
          }
        }
      }
    }
    setCurrentView('report-detail');
  };

  const handleSaveDraft = async (project: FilmProject) => {
    setProjects(prev => [project, ...prev.filter(p => p.id !== project.id)]);
    if (currentUser) {
      await saveProjectToFirestore(currentUser.uid, project);
    }
    setCurrentView('my-projects');
  };

  const handleOpenProject = (projectId: string) => {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    setActiveProject(proj);
    if (proj.reportId) {
      const rep = reports.find(r => r.id === proj.reportId || r.projectId === proj.id) || SAMPLE_REPORTS_LIST[0] || null;
      setActiveReport(rep);
      setCurrentView('report-detail');
    } else {
      setCurrentView('new-analysis');
    }
  };

  const handleOpenReport = (report: CineMatchReport) => {
    setActiveReport(report);
    const linkedProj = projects.find(p => p.id === report.projectId || p.reportId === report.id);
    if (linkedProj) setActiveProject(linkedProj);
    setCurrentView('report-detail');
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const handleDeleteReport = (reportId: string) => {
    setReports(prev => prev.filter(r => r.id !== reportId));
    if (activeReport?.id === reportId) {
      setCurrentView('reports');
    }
  };

  const handleResetDemoData = () => {
    setProjects(SAMPLE_PROJECTS);
    setReports(SAMPLE_REPORTS_LIST);
    setActiveReport(SAMPLE_REPORTS_LIST[0] || null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cinematch_projects');
      localStorage.removeItem('cinematch_reports');
    }
    alert('Demo slate and intelligence reports reset to default verified data.');
  };

  // Filter projects/reports based on topbar global search
  const filteredProjects = searchQuery
    ? projects.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.logline && p.logline.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : projects;

  // Render Login & Registration View first before interface if not mounted or not authenticated
  if (!isMounted || !currentUser) {
    return (
      <LoginView 
        onUserAuthenticated={(user) => {
          setCurrentUser(user);
        }}
      />
    );
  }

  return (
    <AppShell
      currentView={currentView}
      onNavigate={(view) => {
        setIsAnalyzing(false);
        setCurrentView(view);
      }}
      currentUser={currentUser}
      onOpenAuth={() => setAuthModalOpen(true)}
      onSignOut={handleSignOut}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {/* 1. LANDING VIEW */}
      {currentView === 'landing' && (
        <LandingView 
          onStartAnalysis={handleStartNewAnalysis}
          onExploreDemo={() => setCurrentView('dashboard')}
        />
      )}

      {/* 2. DASHBOARD VIEW */}
      {currentView === 'dashboard' && (
        <DashboardView 
          userName={currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Studio Executive'}
          projects={filteredProjects}
          marketSignals={LIVE_MARKET_SIGNALS}
          onOpenProject={handleOpenProject}
          onStartNewAnalysis={handleStartNewAnalysis}
          onNavigateToMarket={() => setCurrentView('market-intelligence')}
          onNavigateToReports={() => setCurrentView('reports')}
        />
      )}

      {/* 3. NEW ANALYSIS VIEW / PROGRESS VIEW */}
      {currentView === 'new-analysis' && (
        isAnalyzing && activeProject ? (
          <AnalysisProgressView 
            project={activeProject}
            onAnalysisComplete={handleAnalysisComplete}
          />
        ) : (
          <NewAnalysisView 
            onRunAnalysis={handleRunAnalysis}
            onSaveDraft={handleSaveDraft}
          />
        )
      )}

      {/* 4. REPORT DETAIL VIEW */}
      {currentView === 'report-detail' && activeReport && (
        <ReportView 
          report={activeReport}
          project={activeProject || undefined}
          onBackToProjects={() => setCurrentView('my-projects')}
          onReAnalyze={() => {
            if (activeProject) {
              handleRunAnalysis(activeProject);
            } else {
              handleStartNewAnalysis();
            }
          }}
        />
      )}

      {/* 5. MARKET INTELLIGENCE VIEW */}
      {currentView === 'market-intelligence' && (
        <MarketIntelligenceView />
      )}

      {/* 6. SIMILAR FILMS VIEW */}
      {currentView === 'similar-films' && (
        <SimilarFilmsView />
      )}

      {/* 7. CASTING INTELLIGENCE VIEW */}
      {currentView === 'casting-intelligence' && (
        <CastingIntelligenceView />
      )}

      {/* 8. RESEARCH SOURCES VIEW */}
      {currentView === 'research-sources' && (
        <ResearchSourcesView />
      )}

      {/* 9. REPORTS ARCHIVE VIEW */}
      {currentView === 'reports' && (
        <ReportsView 
          reports={reports}
          onOpenReport={handleOpenReport}
          onDeleteReport={handleDeleteReport}
        />
      )}

      {/* 10. MY PROJECTS SLATE VIEW */}
      {currentView === 'my-projects' && (
        <MyProjectsView 
          projects={filteredProjects}
          onOpenProject={handleOpenProject}
          onNewAnalysis={handleStartNewAnalysis}
          onDeleteProject={handleDeleteProject}
        />
      )}

      {/* 11. MCP CONNECTORS VIEW */}
      {currentView === 'mcp-connectors' && (
        <MCPConnectorsView />
      )}

      {/* 12. HACKATHON COMPLIANCE MATRIX VIEW */}
      {currentView === 'compliance' && (
        <ComplianceView />
      )}

      {/* 13. SETTINGS VIEW */}
      {currentView === 'settings' && (
        <SettingsView 
          currentUser={currentUser}
          onOpenAuth={() => setAuthModalOpen(true)}
          onSignOut={handleSignOut}
          onResetDemoData={handleResetDemoData}
        />
      )}

      {/* FIREBASE AUTH MODAL */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onUserAuthenticated={(user) => {
          setCurrentUser(user);
          setAuthModalOpen(false);
        }}
      />
    </AppShell>
  );
}
