import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Classes',
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};