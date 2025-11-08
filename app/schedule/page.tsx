import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Clock } from "lucide-react"

const schedule = [
  {
    day: "Day 1: March 25, 2026",
    sessions: [
      { time: "08:00 AM - 09:00 AM", title: "Registration & Welcome Breakfast", speaker: "" },
      {
        time: "09:00 AM - 10:30 AM",
        title: "Opening Keynote: Global Migration Landscape",
        speaker: "H.E. Nana Osei Tagoe",
      },
      { time: "10:30 AM - 11:00 AM", title: "Coffee Break", speaker: "" },
      {
        time: "11:00 AM - 12:30 PM",
        title: "Panel: Policy Frameworks for Sustainable Migration",
        speaker: "Multiple Speakers",
      },
      { time: "12:30 PM - 01:30 PM", title: "Networking Lunch", speaker: "" },
      {
        time: "01:30 PM - 03:00 PM",
        title: "Workshop: Integration Best Practices",
        speaker: "Roberta Metsola, Dr. Ngobi Mbocha-Uchaké",
      },
      { time: "03:00 PM - 03:30 PM", title: "Afternoon Break", speaker: "" },
      {
        time: "03:30 PM - 05:00 PM",
        title: "Session: Economic Opportunities in Migration",
        speaker: "Ambassador Sarah Chen, Dr. Klaus Hoffmann",
      },
    ],
  },
  {
    day: "Day 2: March 26, 2026",
    sessions: [
      { time: "08:00 AM - 09:00 AM", title: "Morning Networking & Breakfast", speaker: "" },
      {
        time: "09:00 AM - 10:30 AM",
        title: "Keynote: Social Cohesion & Community Building",
        speaker: "H.E. David A. Tondu",
      },
      { time: "10:30 AM - 11:00 AM", title: "Coffee Break", speaker: "" },
      { time: "11:00 AM - 12:30 PM", title: "Parallel Sessions A & B", speaker: "Multiple Experts" },
      { time: "12:30 PM - 01:30 PM", title: "Lunch & Networking", speaker: "" },
      {
        time: "01:30 PM - 03:00 PM",
        title: "Workshop: Technology & Digital Solutions",
        speaker: "Dr. Gabriel Obi, Dr. Amira Ahmed-Salim",
      },
      { time: "03:00 PM - 03:30 PM", title: "Afternoon Break", speaker: "" },
      {
        time: "03:30 PM - 05:00 PM",
        title: "Round Table: Youth & Future Leaders",
        speaker: "Panel of Young Professionals",
      },
    ],
  },
  {
    day: "Day 3: March 27, 2026",
    sessions: [
      { time: "08:00 AM - 09:00 AM", title: "Final Breakfast Session", speaker: "" },
      { time: "09:00 AM - 10:30 AM", title: "Key Takeaways & Action Items", speaker: "Roberta Metsola" },
      { time: "10:30 AM - 11:00 AM", title: "Coffee Break", speaker: "" },
      {
        time: "11:00 AM - 12:30 PM",
        title: "Panel: Future of Global Migration Policy",
        speaker: "All Keynote Speakers",
      },
      { time: "12:30 PM - 01:30 PM", title: "Closing Lunch", speaker: "" },
      { time: "01:30 PM - 02:30 PM", title: "Closing Remarks & Summit Conclusion", speaker: "H.E. Special Guest" },
      { time: "02:30 PM onwards", title: "Networking Reception", speaker: "All Attendees" },
    ],
  },
]

export default function Schedule() {
  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Event Schedule</h1>
            <p className="text-xl text-foreground/70 mb-16">March 25-27, 2026 | Dublin Convention Centre</p>

            <div className="space-y-12">
              {schedule.map((day, idx) => (
                <div key={idx} className="border-l-4 border-primary pl-8">
                  <h2 className="text-2xl font-bold mb-6 text-primary">{day.day}</h2>

                  <div className="space-y-3">
                    {day.sessions.map((session, sessionIdx) => (
                      <div key={sessionIdx} className="flex gap-4 pb-4 border-b border-border last:border-b-0">
                        <div className="flex-shrink-0 w-32">
                          <div className="flex items-center gap-2">
                            <Clock size={16} className="text-primary flex-shrink-0" />
                            <span className="text-sm font-semibold text-foreground/70">{session.time}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{session.title}</h3>
                          {session.speaker && (
                            <p className="text-sm text-foreground/60">
                              <span className="text-primary font-medium">Speaker:</span> {session.speaker}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
