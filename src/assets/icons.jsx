// Centralized icons export
import React from 'react';
import {
  Check,
  CheckCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  Search,
  Plus,
  Filter,
  Calendar,
  Tag,
  Trash2,
  Edit2,
  Settings as SettingsIcon,
  Bell,
  Sun,
  Moon,
  LogOut,
  Clock,
  Star,
  Shield,
  HelpCircle,
  Folder,
  X,
  ChevronDown,
  Sparkles,
  Flame,
  BarChart2,
  Sliders,
  CheckSquare
} from 'lucide-react';

export {
  Check,
  CheckCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  Search,
  Plus,
  Filter,
  Calendar,
  Tag,
  Trash2 as Trash,
  Edit2 as Edit,
  SettingsIcon as Settings,
  Bell,
  Sun,
  Moon,
  LogOut as Logout,
  Clock,
  Star,
  Shield,
  HelpCircle as Help,
  Folder,
  X,
  ChevronDown,
  Sparkles,
  Flame,
  BarChart2,
  Sliders,
  CheckSquare
};

// Material Symbols fallback wrapper component
export const MaterialIcon = ({ name, className = '', style = {} }) => (
  <span className={`material-symbols-outlined ${className}`} style={style}>
    {name}
  </span>
);
