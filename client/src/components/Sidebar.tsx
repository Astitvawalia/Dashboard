import { Info, Wrench, Briefcase, Server, Plus, Download, Users, Tag, Megaphone, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  activeContent: string;
  onContentChange: (content: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const sidebarItems = [
  { id: "about", label: "About", icon: Info },
  { id: "technical", label: "Technical", icon: Wrench },
  { 
    id: "business", 
    label: "Business", 
    icon: Briefcase,
    children: [
      { id: "become-affiliate", label: "Become a Affiliate", icon: Users },
      { id: "whitelabeled-solutions", label: "Whitelabeled Solutions", icon: Tag }
    ]
  },
  { 
    id: "service", 
    label: "Service", 
    icon: Server,
    children: [
      { id: "ad-campaign", label: "Ad Campaign", icon: Megaphone },
      { id: "broadcasting", label: "Broadcasting", icon: Radio }
    ]
  },
];

export default function Sidebar({ activeContent, onContentChange, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Sidebar Overlay for Mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        data-testid="sidebar-overlay"
      />

      <aside
        className={`sidebar bg-white border-r border-gray-200 w-64 fixed md:relative h-full z-40 transform transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        data-testid="sidebar-nav"
      >
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Navigation
          </h3>
          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const IconComponent = item.icon;
              const hasChildren = item.children && item.children.length > 0;
              
              return (
                <div key={item.id}>
                  <button
                    onClick={() => onContentChange(item.id)}
                    className={`sidebar-link w-full ${activeContent === item.id ? 'active' : ''}`}
                    data-testid={`sidebar-${item.id}`}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                  
                  {hasChildren && (
                    <div className="ml-6 mt-2 space-y-1">
                      {item.children.map((child) => {
                        const ChildIconComponent = child.icon;
                        return (
                          <button
                            key={child.id}
                            onClick={() => onContentChange(child.id)}
                            className={`sidebar-link w-full text-sm ${activeContent === child.id ? 'active' : ''}`}
                            data-testid={`sidebar-${child.id}`}
                          >
                            <ChildIconComponent className="w-4 h-4" />
                            <span>{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
        
        <div className="border-t border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start p-3 text-sm text-gray-700 hover:bg-gray-50 h-auto"
              data-testid="button-new-project"
            >
              <Plus className="w-5 h-5 mr-3 text-primary" />
              New Project
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start p-3 text-sm text-gray-700 hover:bg-gray-50 h-auto"
              data-testid="button-export-data"
            >
              <Download className="w-5 h-5 mr-3 text-accent" />
              Export Data
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}