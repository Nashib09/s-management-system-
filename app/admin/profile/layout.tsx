import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profile',
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};