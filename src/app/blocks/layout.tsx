import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function BlocksLayout({ children }: { children: React.ReactNode }) {
  return <HomeLayout {...baseOptions()}>
    <div className='container'>
    {children}</div>
    </HomeLayout>;
}
