import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">my app</h1>
          <nav className="space-x-4">
            <a href="/" className="text-blue-600 hover:underline">home</a>
            <a href="/about" className="text-blue-600 hover:underline">about</a>
          </nav>
        </header>

        {/* Main content */}
        <main className="flex-1 max-w-3xl mx-auto p-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center text-sm text-gray-600 py-4 border-t">
          © {new Date().getFullYear()} My App. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
