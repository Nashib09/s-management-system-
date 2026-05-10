import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Messages',
};

export default function FacultyLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};