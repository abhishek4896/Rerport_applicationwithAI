// import React, { useState, useEffect } from 'react'; 
// import Navbar from './components/layout/Navbar';
// import Sidebar from './components/layout/Sidebar';
// import DashboardPage from './pages/DashboardPage';
// import TemplateBrowserPage from './pages/TemplateBrowserPage';
// import TemplateBuilderPage from './pages/TemplateBuilderPage';
// import ExistingReportsPage from './pages/ExistingReportsPage';
// import CreateNewReportPage from './pages/CreateNewReportPage';
// import PromptBuilderListPage from './pages/PromptBuilderListPage';
// import PromptBuilderFormPage from './pages/PromptBuilderFormPage';
// import DataLoaderPage from './pages/DataLoaderPage';
// import ToastContainer from './components/ui/ToastContainer';
// import { useNotification } from './hooks/useNotification';

// function App() {
//   const [currentView, setCurrentView] = useState('dashboard');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [templateBuilderData, setTemplateBuilderData] = useState(null);
//   const [pageData, setPageData] = useState(null);
//   const notification = useNotification();

//   //Load view from URL hash on mount/refresh
//   useEffect(() => {
//     const loadViewFromHash = () => {
//       const hash = window.location.hash.slice(1); // Remove # from hash
//       if (hash && hash !== currentView) {
//         setCurrentView(hash || 'dashboard');
//       }
//     };

//     // Load on mount
//     loadViewFromHash();
//   }, []);

//   //Handle browser back/forward buttons
//   useEffect(() => {
//     const handlePopState = (e) => {
//       const hash = window.location.hash.slice(1);
//       const view = hash || 'dashboard';
      
//       setCurrentView(view);
      
//       // Restore page data if available
//       if (e.state && e.state.pageData) {
//         setPageData(e.state.pageData);
//       }
      
//       // Restore template builder data if available
//       if (e.state && e.state.templateBuilderData) {
//         setTemplateBuilderData(e.state.templateBuilderData);
//       }
//     };

//     // Set initial state
//     window.history.replaceState(
//       { 
//         view: currentView,
//         pageData,
//         templateBuilderData 
//       }, 
//       '', 
//       `#${currentView}`
//     );
    
//     window.addEventListener('popstate', handlePopState);

//     return () => {
//       window.removeEventListener('popstate', handlePopState);
//     };
//   }, []);

//   // Update navigation to use browser history
//   const handleNavigation = (view, data = null) => {
//     setCurrentView(view);
//     setPageData(data);
    
//     if (view === 'template-builder' && data) {
//       setTemplateBuilderData(data);
//     }

//     // Push to browser history
//     window.history.pushState(
//       {
//         view,
//         pageData: data,
//         templateBuilderData: view === 'template-builder' ? data : templateBuilderData
//       },
//       '',
//       `#${view}`
//     );
//   };

//   const renderContent = () => {
//     switch (currentView) {
//       case 'dashboard':
//         return <DashboardPage onNavigate={handleNavigation} notification={notification} />;
      
//       case 'template-browser':
//         return <TemplateBrowserPage onNavigate={handleNavigation} notification={notification} />;
      
//       case 'template-builder':
//         return (
//           <TemplateBuilderPage 
//             onNavigate={handleNavigation} 
//             notification={notification}
//             templateData={templateBuilderData}
//           />
//         );
      
//       case 'existing-reports':
//         return <ExistingReportsPage onNavigate={handleNavigation} notification={notification} />;

//       case 'create-report':
//         return <CreateNewReportPage onNavigate={handleNavigation} notification={notification} />;
      
//       case 'prompt-builder':
//         return <PromptBuilderListPage onNavigate={handleNavigation} notification={notification} />;

//       case 'data-loader':
//         return <DataLoaderPage onNavigate={handleNavigation} notification={notification} />;
      
//       case 'prompt-builder-form':
//         return (
//           <PromptBuilderFormPage 
//             onNavigate={handleNavigation} 
//             notification={notification}
//             pageData={pageData}
//           />
//         );
      
//       default:
//         return (
//           <div className="p-6">
//             <h1 className="text-3xl font-bold text-[#032D60] mb-4">
//               {currentView.charAt(0).toUpperCase() + currentView.slice(1).replace(/-/g, ' ')}
//             </h1>
//             <p className="text-gray-600">This page is under construction...</p>
//             <button
//               onClick={() => handleNavigation('dashboard')}
//               className="mt-4 px-4 py-2 bg-[#032D60] text-white rounded-lg hover:bg-[#02244a]"
//             >
//               ← Back to Dashboard
//             </button>
//           </div>
//         );
//     }
//   };
  
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <ToastContainer 
//         toasts={notification.notifications} 
//         onClose={notification.removeNotification} 
//       />
      
//       <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
//       <div className="flex pt-16">
//         <Sidebar
//           activeItem={currentView}
//           onNavigate={handleNavigation}
//           isOpen={sidebarOpen}
//           onClose={() => setSidebarOpen(false)}
//         />
        
//         <main className="flex-1 min-h-[calc(100vh-4rem)] overflow-auto">
//           {renderContent()}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;

// src/App.jsx

import React, { useState, useEffect } from 'react'; 
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './pages/DashboardPage';
import TemplateBrowserPage from './pages/TemplateBrowserPage';
import TemplateBuilderPage from './pages/TemplateBuilderPage';
import ExistingReportsPage from './pages/ExistingReportsPage';
import CreateNewReportPage from './pages/CreateNewReportPage';
import ReportBuilderPage from './pages/ReportBuilderPage'; // ✅ CHANGE 1: NEW IMPORT
import PromptBuilderListPage from './pages/PromptBuilderListPage';
import PromptBuilderFormPage from './pages/PromptBuilderFormPage';
import DataLoaderPage from './pages/DataLoaderPage';
import ToastContainer from './components/ui/ToastContainer';
import { useNotification } from './hooks/useNotification';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [templateBuilderData, setTemplateBuilderData] = useState(null);
  const [reportBuilderData, setReportBuilderData] = useState(null); // ✅ CHANGE 2: NEW STATE
  const [pageData, setPageData] = useState(null);
  const notification = useNotification();

  //Load view from URL hash on mount/refresh
  useEffect(() => {
    const loadViewFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash && hash !== currentView) {
        setCurrentView(hash || 'dashboard');
      }
    };

    loadViewFromHash();
  }, []);

  //Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (e) => {
      const hash = window.location.hash.slice(1);
      const view = hash || 'dashboard';
      
      setCurrentView(view);
      
      if (e.state && e.state.pageData) {
        setPageData(e.state.pageData);
      }
      
      if (e.state && e.state.templateBuilderData) {
        setTemplateBuilderData(e.state.templateBuilderData);
      }
      
      // ✅ CHANGE 3: RESTORE REPORT BUILDER DATA
      if (e.state && e.state.reportBuilderData) {
        setReportBuilderData(e.state.reportBuilderData);
      }
    };

    // ✅ CHANGE 4: ADD REPORT BUILDER DATA TO STATE
    window.history.replaceState(
      { 
        view: currentView,
        pageData,
        templateBuilderData,
        reportBuilderData // ✅ ADDED
      }, 
      '', 
      `#${currentView}`
    );
    
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Update navigation to use browser history
  const handleNavigation = (view, data = null) => {
    setCurrentView(view);
    setPageData(data);
    
    if (view === 'template-builder' && data) {
      setTemplateBuilderData(data);
    }

    // ✅ CHANGE 5: HANDLE REPORT BUILDER DATA
    if (view === 'report-builder' && data) {
      setReportBuilderData(data);
    }

    // ✅ CHANGE 6: ADD REPORT BUILDER DATA TO HISTORY
    window.history.pushState(
      {
        view,
        pageData: data,
        templateBuilderData: view === 'template-builder' ? data : templateBuilderData,
        reportBuilderData: view === 'report-builder' ? data : reportBuilderData // ✅ ADDED
      },
      '',
      `#${view}`
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigation} notification={notification} />;
      
      case 'template-browser':
        return <TemplateBrowserPage onNavigate={handleNavigation} notification={notification} />;
      
      case 'template-builder':
        return (
          <TemplateBuilderPage 
            onNavigate={handleNavigation} 
            notification={notification}
            templateData={templateBuilderData}
          />
        );
      
      case 'existing-reports':
        return <ExistingReportsPage onNavigate={handleNavigation} notification={notification} />;

      case 'create-report':
        return <CreateNewReportPage onNavigate={handleNavigation} notification={notification} />;
      
      // ✅ CHANGE 7: NEW REPORT BUILDER ROUTE
      case 'report-builder':
        return (
          <ReportBuilderPage 
            onNavigate={handleNavigation} 
            notification={notification}
            reportData={reportBuilderData}
          />
        );
      
      case 'prompt-builder':
        return <PromptBuilderListPage onNavigate={handleNavigation} notification={notification} />;

      case 'data-loader':
        return <DataLoaderPage onNavigate={handleNavigation} notification={notification} />;
      
      case 'prompt-builder-form':
        return (
          <PromptBuilderFormPage 
            onNavigate={handleNavigation} 
            notification={notification}
            pageData={pageData}
          />
        );
      
      default:
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-[#032D60] mb-4">
              {currentView.charAt(0).toUpperCase() + currentView.slice(1).replace(/-/g, ' ')}
            </h1>
            <p className="text-gray-600">This page is under construction...</p>
            <button
              onClick={() => handleNavigation('dashboard')}
              className="mt-4 px-4 py-2 bg-[#032D60] text-white rounded-lg hover:bg-[#02244a]"
            >
              ← Back to Dashboard
            </button>
          </div>
        );
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer 
        toasts={notification.notifications} 
        onClose={notification.removeNotification} 
      />
      
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex pt-16">
        <Sidebar
          activeItem={currentView}
          onNavigate={handleNavigation}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 min-h-[calc(100vh-4rem)] overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;