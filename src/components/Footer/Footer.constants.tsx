import YouTubeIcon from "../Icons/YouTubeIcon/YouTubeIcon";
import InstagramIcon from "../Icons/InstagramIcon/InstagramIcon";
import LinkedInIcon from "../Icons/LinkedInIcon/LinkedlnIcon";
import type { socialLink, FooterSection } from "./Footer.types";

export const SOCIAL_NETWORKS: socialLink[] = [
  {
    id: 1,
    url: "https://www.instagram.com/modsencompany/",
    icon: <InstagramIcon />,
  },
  {
    id: 2,
    url: "https://www.linkedin.com/uas/login?session_redirect=%2Fcompany%2F68534117",
    icon: <LinkedInIcon />,
  },
  {
    id: 3,
    url: "https://www.youtube.com/@modsencompany/featured",
    icon: <YouTubeIcon />,
  },
];

export const NAVIGATION_SECTIONS: FooterSection[] = [
  {
    id: 1,
    title: "Company",
    links: [
      { id: 1, label: "About", url: "/About" },
      { id: 2, label: "Features", url: "/Features" },
      { id: 3, label: "Works", url: "/Works" },
      { id: 4, label: "Career", url: "/Career" },
    ],
  },
  {
    id: 2,
    title: "Help",
    links: [
      { id: 1, label: "Company support", url: "/Company support" },
      { id: 2, label: "Delivery details", url: "/Delivery details" },
      { id: 3, label: "Terms & conditions", url: "/Terms & conditions" },
      { id: 4, label: "Privacy policy", url: "/Privacy policy" },
    ],
  },
];
