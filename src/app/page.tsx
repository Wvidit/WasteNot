import { Header } from '@/components/layout/header';
import { WasteLogger } from '@/components/waste-logger';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight font-headline sm:text-5xl">
              Turn Your Leftovers into Less Waste
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Snap a photo of your food waste, and we&apos;ll help you understand and
              reduce it. It&apos;s that simple.
            </p>
          </div>

          <div className="mt-8 md:mt-12">
            <WasteLogger />
          </div>
        </div>
      </main>
    </div>
  );
}
