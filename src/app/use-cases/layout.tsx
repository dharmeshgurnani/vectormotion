import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function UseCasesLayout({ children }: LayoutProps<'/use-cases'>) {
  return <HomeLayout {...baseOptions()}>{children}</HomeLayout>;
}
