import AppLayout from "@/components/AppLayout";

export default function AppLayoutPage({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
