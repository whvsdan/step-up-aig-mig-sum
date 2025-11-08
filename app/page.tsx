import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, Globe, TrendingUp, Sparkles } from "lucide-react"

export default function Home() {
  const speakersPreview = [
    { name: "H.E. Nana Osei Tagoe", role: "Special Guest of Honour", org: "Ghana" },
    { name: "H.E. David A. Tondu", role: "Special Guest of Honour", org: "Cameroon" },
    { name: "Roberta Metsola", role: "EDPO Chair", org: "European Parliament" },
    { name: "Plus 12+ distinguished speakers", role: "Government & International Leaders", org: "" },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 relative overflow-hidden pt-20 pb-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-40 animate-pulse"></div>
          <div
            className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-30 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-fade-in">
                <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 transition-all duration-300 ease-out hover:border-primary/40">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-primary text-sm font-semibold">March 25-27, 2026</span>
                </div>

                <div className="space-y-4">
                  <h1 className="text-6xl md:text-7xl font-bold text-balance leading-tight tracking-tight">
                    Migration
                    <br />
                    <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                      Summit 2026
                    </span>
                  </h1>
                </div>

                <p className="text-xl text-foreground/70 font-light leading-relaxed">
                  Solution for Stability and Growth
                </p>

                <p className="text-lg text-foreground/60 leading-relaxed">
                  Building sustainable pathways for migration, integration, and shared prosperity at the Dublin
                  Convention Centre.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Link href="/register" className="flex-1 sm:flex-none">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:shadow-xl text-white transition-all duration-300 ease-out hover:scale-105 active:scale-95"
                    >
                      Register Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/about" className="flex-1 sm:flex-none">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto transition-all duration-300 ease-out hover:bg-primary/10 hover:border-primary bg-transparent"
                    >
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Column - Features Card */}
              <div className="relative hidden md:block animate-scale-in">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-300 ease-out"></div>
                <div className="glass-card rounded-2xl p-8 shadow-xl hover:shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300 ease-out">
                        <Globe className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Global Perspectives</h3>
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          15+ distinguished speakers from government, international organizations
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-all duration-300 ease-out">
                        <Users className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Expert Discussions</h3>
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          3-day conference on migration, integration, and development
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-all duration-300 ease-out">
                        <TrendingUp className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Shared Growth</h3>
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          Solutions for building prosperous communities
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Speakers Preview */}
        <section className="py-24 bg-muted/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-5xl font-bold tracking-tight gradient-text">Distinguished Speakers</h2>
              <p className="text-lg text-foreground/60">Learn from world leaders and policy experts</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {speakersPreview.map((speaker, idx) => (
                <div key={idx} className="glass-card rounded-xl p-6 hover-lift group cursor-pointer">
                  <div className="aspect-square bg-gradient-to-br from-primary/15 to-secondary/15 rounded-lg mb-4 flex items-center justify-center group-hover:from-primary/25 group-hover:to-secondary/25 transition-all duration-300 ease-out">
                    <Users className="w-12 h-12 text-primary/40 group-hover:text-primary/60 transition-all duration-300 ease-out" />
                  </div>
                  <h4 className="font-semibold text-sm leading-tight">{speaker.name}</h4>
                  <p className="text-xs text-primary font-medium mt-2">{speaker.role}</p>
                  {speaker.org && <p className="text-xs text-foreground/50 mt-1">{speaker.org}</p>}
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/speakers">
                <Button
                  variant="outline"
                  size="lg"
                  className="transition-all duration-300 ease-out hover:bg-primary hover:text-white hover:border-primary bg-transparent"
                >
                  View All Speakers
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-primary to-secondary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-48 -mb-24"></div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
            <h2 className="text-5xl font-bold tracking-tight">Join Us in Dublin</h2>
            <p className="text-xl opacity-90 leading-relaxed">
              Secure your place at the most important migration summit of the year
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/register" className="flex-1 sm:flex-none">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 transition-all duration-300 ease-out hover:scale-105 active:scale-95 font-semibold"
                >
                  Register Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/tickets" className="flex-1 sm:flex-none">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white text-white hover:bg-white/10 transition-all duration-300 ease-out bg-transparent"
                >
                  View Tickets
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
