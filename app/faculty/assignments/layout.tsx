import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Assignments',
};

export default function FacultyLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};