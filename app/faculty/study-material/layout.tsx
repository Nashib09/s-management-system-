import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Study Materials',
};

export default function FacultyLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};