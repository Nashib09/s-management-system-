import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Attendance',
};

export default function FacultyLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};