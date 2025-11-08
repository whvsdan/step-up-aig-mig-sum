import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-12">About Migration Summit 2026</h1>

            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-4 text-primary">Event Overview</h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Migration Summit 2026 is an international conference organized by the Step-Up Aid International
                  Initiative, bringing together world leaders, policymakers, and experts to address the critical
                  challenges and opportunities of global migration.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 text-primary">Theme</h2>
                <h3 className="text-2xl font-semibold mb-3">Solution for Stability and Growth</h3>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Building sustainable pathways for migration, integration, and shared prosperity. This theme emphasizes
                  collaborative approaches to creating stable communities while driving economic and social growth
                  through inclusive migration policies.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 text-primary">Event Details</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h4 className="font-semibold mb-2">Dates</h4>
                    <p className="text-foreground/80">March 25-27, 2026</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h4 className="font-semibold mb-2">Location</h4>
                    <p className="text-foreground/80">Dublin Convention Centre, Dublin, Ireland</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h4 className="font-semibold mb-2">Time</h4>
                    <p className="text-foreground/80">08:00 AM - 5:00 PM daily</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h4 className="font-semibold mb-2">Organizer</h4>
                    <p className="text-foreground/80">Step-Up Aid International Initiative</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  To facilitate dialogue and collaboration among global leaders, policymakers, and stakeholders to
                  develop effective, humane, and sustainable solutions for international migration challenges while
                  promoting integration and shared prosperity across borders.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
