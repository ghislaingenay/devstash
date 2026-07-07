import React from "react";
import {
  Code,
  FileText,
  Terminal,
  Link,
  MessageCircle,
  Icon as LucideIcon,
} from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  Code,
  FileText,
  Terminal,
  Link,
  MessageCircle,
};

interface IconProps {
  name: string;
  className?: string;
  color?: string;
}

const Icon = ({ name, ...props }: IconProps) => {
  const LucideIcon = iconMap[name];
  if (!LucideIcon) {
    return null;
  }
  return <LucideIcon {...props} />;
};

export default Icon;
