import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Folder,
  Star,
  Settings,
  Edit,
  List,
  Grid,
  MessageCircle,
  Bell,
  ChevronRight,
  AlertCircle,
  Sliders,
  Box,
  FileText,
  User,
  Info,
  Logs,
  CheckSquare,
  Calendar,
  Eye,
  ShoppingCart,
  Users,
  ShoppingBag,
  PackageCheck,
  Receipt,
  PackageX,
  CreditCard,
  FileEdit,
  TrendingUp,
  UserCircle,
  FileSignature,
  ClipboardList,
  Truck,
  FileCheck,
  RotateCcw,
  Wallet,
  Edit3,
  Package,
  Layers,
  Warehouse,
  ClipboardCheck,
  ArrowLeftRight,
  PackagePlus,
  BookOpen,
  BarChart3,
  Factory,
  ListTree,
  Hammer,
  Cog,
  CheckCircle,
  FileInput,
  Trash2,
  PieChart,
  DollarSign,
  BookMarked,
  Landmark,
  ArrowDownToLine,
  ArrowUpFromLine,
  RefreshCw,
  Target,
  FileSpreadsheet,
  UsersRound,
  Building2,
  Briefcase,
  CalendarX,
  Clock,
  Banknote,
  Calculator,
  Building,
  Home,
  FolderTree,
  TrendingDown,
  Wrench,
  FileBarChart,
  UserPlus,
  Activity,
  Megaphone,
  Contact,
  BarChart,
  Scale,
  Waves,
  Clock3,
  Clock4,
  FileSearch,
  UserCog,
  ShieldCheck,
  SlidersHorizontal,
  FileKey,
  Database,
  LayoutDashboard,
} from "lucide-react";
import { observer } from "mobx-react-lite";
import { menuStore } from "@/store/menu-store";
import { layoutStore } from "@/store/layout-store";

const iconMap: Record<string, React.ReactNode> = {
  Folder: <Folder size={16} />,
  Star: <Star size={14} />,
  Settings: <Settings size={14} />,
  Edit: <Edit size={14} />,
  List: <List size={14} />,
  Grid: <Grid size={14} />,
  MessageCircle: <MessageCircle size={14} />,
  Bell: <Bell size={14} />,
  AlertCircle: <AlertCircle size={14} />,
  Sliders: <Sliders size={14} />,
  Box: <Box size={14} />,
  FileText: <FileText size={14} />,
  User: <User size={14} />,
  Info: <Info size={14} />,
  Logs: <Logs size={14} />,
  CheckSquare: <CheckSquare size={14} />,
  Calendar: <Calendar size={14} />,
  Eye: <Eye size={14} />,
  LayoutDashboard: <LayoutDashboard size={14} />,
  Home: <Home size={14} />,
  ShoppingCart: <ShoppingCart size={14} />,
  Users: <Users size={14} />,
  ShoppingBag: <ShoppingBag size={14} />,
  PackageCheck: <PackageCheck size={14} />,
  Receipt: <Receipt size={14} />,
  PackageX: <PackageX size={14} />,
  CreditCard: <CreditCard size={14} />,
  FileEdit: <FileEdit size={14} />,
  TrendingUp: <TrendingUp size={14} />,
  UserCircle: <UserCircle size={14} />,
  FileSignature: <FileSignature size={14} />,
  ClipboardList: <ClipboardList size={14} />,
  Truck: <Truck size={14} />,
  FileCheck: <FileCheck size={14} />,
  RotateCcw: <RotateCcw size={14} />,
  Wallet: <Wallet size={14} />,
  Edit3: <Edit3 size={14} />,
  Package: <Package size={14} />,
  Layers: <Layers size={14} />,
  Warehouse: <Warehouse size={14} />,
  ClipboardCheck: <ClipboardCheck size={14} />,
  ArrowLeftRight: <ArrowLeftRight size={14} />,
  PackagePlus: <PackagePlus size={14} />,
  BookOpen: <BookOpen size={14} />,
  BarChart3: <BarChart3 size={14} />,
  Factory: <Factory size={14} />,
  ListTree: <ListTree size={14} />,
  Hammer: <Hammer size={14} />,
  Cog: <Cog size={14} />,
  CheckCircle: <CheckCircle size={14} />,
  FileInput: <FileInput size={14} />,
  Trash2: <Trash2 size={14} />,
  PieChart: <PieChart size={14} />,
  DollarSign: <DollarSign size={14} />,
  BookMarked: <BookMarked size={14} />,
  Landmark: <Landmark size={14} />,
  ArrowDownToLine: <ArrowDownToLine size={14} />,
  ArrowUpFromLine: <ArrowUpFromLine size={14} />,
  RefreshCw: <RefreshCw size={14} />,
  Target: <Target size={14} />,
  FileSpreadsheet: <FileSpreadsheet size={14} />,
  UsersRound: <UsersRound size={14} />,
  Building2: <Building2 size={14} />,
  Briefcase: <Briefcase size={14} />,
  CalendarX: <CalendarX size={14} />,
  Clock: <Clock size={14} />,
  Banknote: <Banknote size={14} />,
  Calculator: <Calculator size={14} />,
  Building: <Building size={14} />,
  FolderTree: <FolderTree size={14} />,
  TrendingDown: <TrendingDown size={14} />,
  Wrench: <Wrench size={14} />,
  FileBarChart: <FileBarChart size={14} />,
  UserPlus: <UserPlus size={14} />,
  Activity: <Activity size={14} />,
  Megaphone: <Megaphone size={14} />,
  Contact: <Contact size={14} />,
  BarChart: <BarChart size={14} />,
  Scale: <Scale size={14} />,
  Waves: <Waves size={14} />,
  Clock3: <Clock3 size={14} />,
  Clock4: <Clock4 size={14} />,
  FileSearch: <FileSearch size={14} />,
  UserCog: <UserCog size={14} />,
  ShieldCheck: <ShieldCheck size={14} />,
  SlidersHorizontal: <SlidersHorizontal size={14} />,
  FileKey: <FileKey size={14} />,
  Database: <Database size={14} />,
};

const STORAGE_KEY = "sidebar_open_groups_v1";

const SidebarMenu: React.FC = observer(() => {
  const menu = menuStore.allMenu;
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [isBottom, setIsBottom] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const username = "Mukhlim Kurowo";
  const avatarUrl = "https://i.pravatar.cc/256?u=mukhlim";

  const isMobileOrTablet = () =>
    typeof window !== "undefined" && window.innerWidth <= 1024;

  // Load state
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setOpenGroups(JSON.parse(saved));
      } catch {
        console.warn("Failed to parse saved sidebar state");
      }
    }
  }, []);

  // Init open groups
  useEffect(() => {
    setOpenGroups((prev) => {
      const updated: Record<string, boolean> = { ...prev };
      for (const g of menu) {
        if (updated[g.label] === undefined) {
          updated[g.label] = g.open ?? true;
        }
      }
      return updated;
    });
  }, [menu]);

  // Save state persistently
  useEffect(() => {
    if (Object.keys(openGroups).length > 0)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openGroups));
  }, [openGroups]);

  const toggleGroup = (label: string, accordion?: boolean) => {
    setOpenGroups((prev) => {
      const newState: Record<string, boolean> = {};
      if (accordion) {
        for (const key of Object.keys(prev)) {
          newState[key] = key === label ? !prev[key] : false;
        }
      } else {
        Object.assign(newState, prev);
        newState[label] = !prev[label];
      }
      return newState;
    });
  };

  const toggleSub = (label: string) =>
    setOpenSub((prev) => (prev === label ? null : label));

  // Scroll indicator fade
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const nearBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight <= 16;
      setIsBottom(nearBottom);
    };
    el.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const renderItems = (items?: any[], visible = true) =>
    items?.map((item, i) => {
      const content = (
        <>
          {item.iconKey && iconMap[item.iconKey]}
          <span>{item.label}</span>
        </>
      );

      const className = "flex items-center gap-2 text-sm px-2 py-1 rounded hover:bg-gray-700/40 cursor-pointer transition-all";
      const style = {
        transitionDelay: `${i * 60}ms`,
        transitionDuration: "700ms",
        transform: visible ? "translateY(0)" : "translateY(-8px)",
        opacity: visible ? 1 : 0,
      };

      if (item.path) {
        return (
          <Link
            key={item.label}
            to={item.path}
            className={className}
            style={style}
            onClick={() => {
              item.onClick?.();
              if (isMobileOrTablet()) layoutStore.setSidebarCollapsed(true);
            }}
          >
            {content}
          </Link>
        );
      }

      return (
        <div
          key={item.label}
          onClick={() => {
            item.onClick?.();
            if (isMobileOrTablet()) layoutStore.setSidebarCollapsed(true);
          }}
          className={className}
          style={style}
        >
          {content}
        </div>
      );
    });

  return (
    <div className="relative h-full w-full flex flex-col bg-transparent backdrop-blur-md">
      {/* Avatar */}
  <div className="flex flex-col items-center justify-center px-4 py-6 border-b bg-transparent" style={{ borderColor: 'var(--theme-border-tertiary)' }}>
        <div className="relative">
          <img
            src={avatarUrl}
            alt="User avatar"
            className="w-32 h-32 rounded-full object-cover border-2 mb-3 transition-all duration-300"
            style={{ borderColor: 'var(--theme-border-secondary)' }}
          />
          <span className="absolute bottom-3 right-4 w-4 h-4 bg-green-500 border-2 rounded-full" style={{ borderColor: 'var(--theme-bg-primary)' }}></span>
        </div>
  <span className="text-base font-semibold tracking-wide" style={{ color: 'var(--theme-text-primary)' }}>
          {username}
        </span>
      </div>

      {/* ✅ Scrollable area tanpa scrollbar */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-2 py-3 scrollbar-none bg-transparent"
      >
        {menu.map((group) => {
          const isOpen = openGroups[group.label];
          const isAccordion = group.accordion ?? false;

          return (
            <div key={group.label} className="mb-2">
              <button
                onClick={() => toggleGroup(group.label, isAccordion)}
                className="flex items-center justify-between w-full text-sm px-3 py-2 rounded-md transition-all"
                style={{
                  background: isOpen ? 'var(--theme-bg-secondary)' : 'transparent',
                  color: isOpen ? 'var(--theme-text-primary)' : 'var(--theme-text-tertiary)',
                  border: isOpen ? `1px solid var(--theme-border-tertiary)` : 'none'
                }}
                onMouseEnter={(e) => !isOpen && (e.currentTarget.style.background = 'var(--theme-bg-hover)')}
                onMouseLeave={(e) => !isOpen && (e.currentTarget.style.background = 'transparent')}
              >
                <div className="flex items-center gap-2">
                  {group.iconKey && iconMap[group.iconKey]}
                  <span>{group.label}</span>
                </div>
                <ChevronRight
                  size={14}
                  className={`opacity-70 transform transition-transform duration-300 ${
                    isOpen ? "rotate-90" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`transition-[max-height,opacity] duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] overflow-hidden ${
                  isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="ml-5 mt-1 space-y-1" style={{ color: 'var(--theme-text-muted)' }}>
                  {renderItems(group.items, isOpen)}
                  {group.subGroups?.map((sub) => {
                    const subOpen = openSub === sub.label;
                    return (
                      <div key={sub.label} className="mt-2">
                        <button
                          onClick={() => toggleSub(sub.label)}
                          className="flex items-center justify-between w-full px-2 py-1 rounded text-sm transition-all"
                          style={{ color: 'var(--theme-text-tertiary)' }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--theme-bg-hover)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <div className="flex items-center gap-2">
                            {sub.iconKey && iconMap[sub.iconKey]}
                            <span>{sub.label}</span>
                          </div>
                          <ChevronRight
                            size={14}
                            className={`opacity-70 transform transition-transform duration-300 ${
                              subOpen ? "rotate-90" : "rotate-0"
                            }`}
                          />
                        </button>

                        <div
                          className={`transition-[max-height,opacity] duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] overflow-hidden ${
                            subOpen
                              ? "max-h-[500px] opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="ml-5 mt-1 space-y-1" style={{ color: 'var(--theme-text-muted)' }}>
                            {renderItems(sub.items, subOpen)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fade bawah */}
      <div
    className={`absolute bottom-0 left-0 right-0 h-8 pointer-events-none transition-opacity duration-500 ${
          isBottom ? "opacity-0" : "opacity-100"
    }`}
        style={{
          background: `linear-gradient(to top, var(--theme-bg-primary) 0%, transparent 100%)`
        }}
      />
    </div>
  );
});

export default SidebarMenu;
