import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BarChart3, BookOpen, TrendingUp, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const routes = [
    { path: "/", label: "Practice", icon: BarChart3 },
    { path: "/progress", label: "Progress", icon: TrendingUp },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass-card px-2 py-2 flex items-center gap-1 border-0">
        {routes.map((route) => {
          const Icon = route.icon;
          const isActive = location.pathname === route.path;
          
          return (
            <Button
              key={route.path}
              variant={isActive ? "default" : "ghost"}
              size="sm"
              onClick={() => navigate(route.path)}
              className={cn(
                "interactive-scale focus-ring transition-all duration-300",
                isActive
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "text-foreground-muted hover:text-foreground hover:bg-surface/50"
              )}
            >
              <Icon className="w-4 h-4 mr-2" />
              {route.label}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}

export function BackButton() {
  const navigate = useNavigate();
  
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => navigate(-1)}
      className="interactive-scale focus-ring text-foreground-muted hover:text-foreground"
    >
      <ArrowLeft className="w-4 h-4 mr-2" />
      Back
    </Button>
  );
}