export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen p-4 flex flex-col justify-center">
      {children}
    </main>
  );
}
