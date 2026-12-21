import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { repoUrl } from "@/lib/site";
export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: repoUrl,
    nav: {
      title: "VectorMotion",
    },
    links: [
      {
        icon: false,
        type: 'menu',
        text: 'Blocks',
        url: '/blocks',
        items: [
          {
            text: 'Finance',
            description: 'Revenue, spend, and operating dashboard blocks',
            url: '/blocks/finance',
          },
          {
            text: 'AI / ML',
            description: 'Model, inference, and agent dashboard blocks',
            url: '/blocks/ai-ml',
          },
          {
            text: 'Education',
            description: 'Learning and cohort dashboard blocks',
            url: '/blocks/education',
          },
          {
            text: 'Healthcare',
            description: 'Patient, claims, and operations dashboard blocks',
            url: '/blocks/medical',
          },
          {
            text: 'E-commerce',
            description: 'Cart, order, and store dashboard blocks',
            url: '/blocks/e-commerce',
          },
          {
            text: 'All blocks',
            description: 'Browse the full block library',
            url: '/blocks',
          }
        ],
        secondary: false,
      },
      {
        icon: false,
        text: 'Docs',
        url: '/docs',
        secondary: false,
      },
      {
        icon: false,
        type: 'menu',
        text: 'Resources',
        url: '/templates',
        items: [
          {
            text: 'Templates',
            description: 'Start from finished dashboard screens',
            url: '/templates',
          },
          {
            text: 'Use cases',
            description: 'Find the right blocks for common dashboard jobs',
            url: '/use-cases',
          },
          {
            text: 'Articles',
            description: 'Practical guides for dashboard builders',
            url: '/articles',
          },
        ],
        secondary: false,
      }
    ]
  };
}
