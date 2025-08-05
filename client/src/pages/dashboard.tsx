import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import MainContent from "@/components/MainContent";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("docs");
  const [activeContent, setActiveContent] = useState("about");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSectionChange = (section: string) => {
    setIsLoading(true);
    setActiveSection(section);
    setTimeout(() => {
      setIsLoading(false);
      // For demo purposes, show about content for all header nav items
      setActiveContent("about");
    }, 500);
  };

  const handleContentChange = (content: string) => {
    setIsLoading(true);
    setActiveContent(content);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
    
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-gray-50 font-sans">
      <Header
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        data-testid="header"
      />
      
      <div className="flex h-full pt-16">
        <Sidebar
          activeContent={activeContent}
          onContentChange={handleContentChange}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          data-testid="sidebar"
        />
        
        <MainContent
          activeContent={activeContent}
          isLoading={isLoading}
          data-testid="main-content"
        />
      </div>
    </div>
  );
}
