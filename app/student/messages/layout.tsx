import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Messages',
};

export default function StudentLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
};