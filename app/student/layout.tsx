import DashboardShell from '@/components/dashboard-shell';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Dashboard',
};

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <DashboardShell
      role='STUDENT'
      title='Student Dashboard'
      userName={session?.user?.name || undefined}
    >
      {children}
    </DashboardShell>
  );
}