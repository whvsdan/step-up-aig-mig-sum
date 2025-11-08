import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Users } from "lucide-react"

const speakers = [
  { id: 1, name: "H.E. Nana Osei Tagoe", role: "Special Guest of Honour", org: "Republic of Ghana", keynote: true },
  { id: 2, name: "H.E. David A. Tondu", role: "Special Guest of Honour", org: "Republic of Cameroon", keynote: true },
  { id: 3, name: "Roberta Metsola", role: "EDPO Chair", org: "European Parliament", keynote: true },
  {
    id: 4,
    name: "H.E. Adm. Julius Adeniran",
    role: "IDA Head",
    org: "International Diaspora Alliance",
    keynote: false,
  },
  { id: 5, name: "Dr. Ngobi Mbocha-Uchaké", role: "Policy Director", org: "EDPO", keynote: false },
  { id: 6, name: "Dr. Gabriel Obi", role: "Senior Advisor", org: "Migration Policy Institute", keynote: false },
  {
    id: 7,
    name: "Dr. Amira Ahmed-Salim",
    role: "Head of Research",
    org: "International Organization for Migration",
    keynote: false,
  },
  { id: 8, name: "Prof. Samuel Migwi", role: "Director", org: "East African Integration Centre", keynote: false },
  { id: 9, name: "Ambassador Sarah Chen", role: "Deputy Director", org: "UNHCR", keynote: false },
  { id: 10, name: "Dr. Michael Patterson", role: "Policy Advisor", org: "Global Prosperity Forum", keynote: false },
  { id: 11, name: "Hon. Layla Karim", role: "Parliamentary Speaker", org: "Nordic Council", keynote: false },
  { id: 12, name: "Dr. Klaus Hoffmann", role: "Economic Advisor", org: "EU Commission", keynote: false },
]

export default function Speakers() {
  const keynoteSpeakers = speakers.filter((s) => s.keynote)
  const panelSpeakers = speakers.filter((s) => !s.keynote)

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Distinguished Speakers</h1>
            <p className="text-xl text-foreground/70 mb-16">
              Meet the world leaders and experts shaping migration policy
            </p>

            {/* Keynote Speakers */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold mb-8 text-primary">Keynote Speakers</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {keynoteSpeakers.map((speaker) => (
                  <div
                    key={speaker.id}
                    className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg overflow-hidden hover:border-primary transition-colors"
                  >
                    <div className="aspect-square bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Users className="w-20 h-20 text-primary-foreground/50" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg mb-1">{speaker.name}</h3>
                      <p className="text-primary font-semibold text-sm mb-2">{speaker.role}</p>
                      <p className="text-foreground/70 text-sm">{speaker.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel Speakers */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-primary">Panel Speakers & Experts</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {panelSpeakers.map((speaker) => (
                  <div
                    key={speaker.id}
                    className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors"
                  >
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-4 flex items-center justify-center">
                      <Users className="w-10 h-10 text-primary/50" />
                    </div>
                    <h4 className="font-semibold text-sm line-clamp-2">{speaker.name}</h4>
                    <p className="text-xs text-primary font-medium mt-1">{speaker.role}</p>
                    <p className="text-xs text-foreground/60 mt-2 line-clamp-2">{speaker.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
