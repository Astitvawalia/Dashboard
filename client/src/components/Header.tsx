import { Bell, HelpCircle, User, Menu, Code } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onMenuToggle: () => void;
}

const navItems = [
  { id: "docs", label: "Docs", icon: "book" },
  { id: "dev", label: "Dev", icon: "laptop-code" },
  { id: "essential", label: "Essential", icon: "star" },
  { id: "pricing", label: "Pricing", icon: "dollar-sign" },
  { id: "configuration", label: "Configuration", icon: "cog" },
];

export default function Header({ activeSection, onSectionChange, onMenuToggle }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Code className="text-white h-4 w-4" data-testid="logo-icon" />
          </div>
          <span className="font-semibold text-gray-900 text-lg" data-testid="logo-text">
            DevConsole
          </span>
        </div>
        
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              data-testid={`nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          data-testid="button-notifications"
        >
          <Bell className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          data-testid="button-help"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center" data-testid="avatar">
          <User className="text-gray-600 h-4 w-4" />
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden p-2 text-gray-500 hover:text-gray-700"
          onClick={onMenuToggle}
          data-testid="button-mobile-menu"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}