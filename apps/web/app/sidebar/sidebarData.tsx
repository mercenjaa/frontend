import {
  GalleryVerticalEndIcon,
  AudioLinesIcon,
  TerminalIcon,
  BotIcon,
  SettingsIcon,
  Settings2Icon,
  FrameIcon,
  LayoutDashboard,
} from "lucide-react"
import { CONSTANTS } from "@/lib/constants"

export const sidebarData = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: CONSTANTS.appName,
      logo: <GalleryVerticalEndIcon />,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: <AudioLinesIcon />,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: <TerminalIcon />,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Overview",
      url: "#",
      icon: <LayoutDashboard />,
      isActive: true,
      items: [
        {
          title: "Dashboard",
          url: "#",
        },
      ],
    },
    {
      title: "Templates",
      url: "#",
      icon: <BotIcon />,
      items: [
        {
          title: "Email",
          url: "/templates/email",
        },
        {
          title: "WhatsApp",
          url: "/templates/whatsapp",
        },
        {
          title: "SMS",
          url: "/templates/sms",
        },
      ],
    },
    {
      title: "Security",
      url: "#",
      icon: <SettingsIcon />,
      items: [
        {
          title: "Tokens",
          url: "/security/tokens",
        },
        {
          title: "MFA",
          url: "/security/mfa",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: <Settings2Icon />,
      items: [
        {
          title: "Activities",
          url: "/settings/activities",
        },
        {
          title: "Team",
          url: "/settings/team",
        },
        {
          title: "Billing",
          url: "/settings/billing",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: <FrameIcon />,
    },
  ],
}
