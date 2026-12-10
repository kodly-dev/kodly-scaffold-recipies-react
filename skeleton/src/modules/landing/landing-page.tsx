import { WelcomeHero } from "./components/welcome-hero";

export function LandingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <WelcomeHero />
      </div>
    </div>
  );
}
