export type SiteRoute = {
  href: string;
  label: string;
  blurb: string;
};

export type SiteGroup = {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  routes: SiteRoute[];
};

export const siteGroups: SiteGroup[] = [
  {
    id: "discover",
    label: "Discover",
    eyebrow: "Find your people",
    description: "Explore destinations, stories, and the first path into community.",
    routes: [
      {
        href: "/destination-explorer",
        label: "Destination Explorer",
        blurb: "Spin through community hotspots, events, tips, and travel overlap."
      },
      {
        href: "/blog",
        label: "Blog & Stories",
        blurb: "Read cinematic travel stories, guides, and community wisdom."
      },
      {
        href: "/success-stories",
        label: "Success Stories",
        blurb: "See what real friendships, dinners, and safety rituals look like."
      }
    ]
  },
  {
    id: "connect",
    label: "Connect",
    eyebrow: "Move from match to belonging",
    description: "See how people meet, message, and become part of the network.",
    routes: [
      {
        href: "/how-it-works",
        label: "How It Works",
        blurb: "Walk through the platform with live matching, chat, dining, and safety demos."
      },
      {
        href: "/community-hub",
        label: "Community Hub",
        blurb: "Drop into the live social pulse of the platform."
      },
      {
        href: "/messages",
        label: "Messaging Center",
        blurb: "Explore conversational UX with safety and travel context built in."
      }
    ]
  },
  {
    id: "trust",
    label: "Trust",
    eyebrow: "Travel with confidence",
    description: "See the systems that make the experience warm, safe, and real.",
    routes: [
      {
        href: "/safety-center",
        label: "Safety Center",
        blurb: "Interactive demos for check-ins, buddies, alerts, and support."
      },
      {
        href: "/about",
        label: "About Us",
        blurb: "Understand the story, team, and philosophy behind the product."
      },
      {
        href: "/notifications",
        label: "Notification Center",
        blurb: "Review the calm, contextual alerting model that keeps members connected."
      }
    ]
  },
  {
    id: "identity",
    label: "Identity",
    eyebrow: "Show your travel self",
    description: "Move from onboarding to personal profile and trip-based identity.",
    routes: [
      {
        href: "/onboarding",
        label: "Onboarding Flow",
        blurb: "Experience the first-run journey from style selection to first match."
      },
      {
        href: "/profile",
        label: "Profile",
        blurb: "See how travel identity, reviews, stats, and trip intent come together."
      },
      {
        href: "/dashboard",
        label: "Dashboard",
        blurb: "View the member home layer with active matches, connections, and signals."
      }
    ]
  }
];

export const flattenedRoutes: SiteRoute[] = siteGroups.flatMap((group) => group.routes);

export function getAdjacentRoutes(pathname: string): {
  previous: SiteRoute | null;
  next: SiteRoute | null;
} {
  const currentIndex = flattenedRoutes.findIndex((route) => route.href === pathname);

  if (currentIndex === -1) {
    return { previous: null, next: flattenedRoutes[0] ?? null };
  }

  return {
    previous: currentIndex > 0 ? flattenedRoutes[currentIndex - 1] : null,
    next: currentIndex < flattenedRoutes.length - 1 ? flattenedRoutes[currentIndex + 1] : null
  };
}
