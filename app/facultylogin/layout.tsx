import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faculty Login',
};

export default function FacultyLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};