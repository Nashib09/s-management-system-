import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Assignments',
};

export default function StudentLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};