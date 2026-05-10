import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Info',
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};