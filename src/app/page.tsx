import HomeClient from '@/components/HomeClient';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Static server-rendered content for SEO crawlers */}
      <noscript>
        <section className="py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="font-bold text-gray-900 mb-3 text-4xl sm:text-5xl lg:text-6xl">
                <span className="text-blue-600">Domain</span>Hunt
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg sm:text-xl">
                Check domain availability instantly. Search 50+ TLDs at once and compare prices.
              </p>
            </div>
            <div className="max-w-2xl mx-auto mt-12 text-center">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-gray-50">
                  <p className="text-gray-600">Search 50+ TLDs simultaneously</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50">
                  <p className="text-gray-600">Real-time pricing from registrars</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50">
                  <p className="text-gray-600">Lightning-fast availability check</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50">
                  <p className="text-gray-600">Smart domain name suggestions</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <footer className="py-8 border-t border-gray-200">
          <div className="container mx-auto px-4 text-center text-sm text-gray-500">
            <p>DomainHunt - Fast &amp; Powerful Domain Search</p>
            <p className="mt-1">50+ TLD default search. Any specific TLD searchable.</p>
          </div>
        </footer>
      </noscript>

      {/* Interactive client component */}
      <HomeClient />
    </main>
  );
}
