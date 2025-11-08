export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-lg mb-4">Migration Summit 2026</h4>
            <p className="text-sm opacity-90">
              Building sustainable pathways for migration, integration, and shared prosperity.
            </p>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-75 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-75 transition">
                  Speakers
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-75 transition">
                  Schedule
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-75 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Event Info</h5>
            <ul className="space-y-2 text-sm">
              <li>March 25-27, 2026</li>
              <li>Dublin Convention Centre</li>
              <li>Dublin, Ireland</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Contact</h5>
            <p className="text-sm">+234 703 477 8053</p>
            <p className="text-sm">info@migrationsummit.ie</p>
          </div>
        </div>
        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2026 Migration Summit. Organized by Step-Up Aid International Initiative.</p>
        </div>
      </div>
    </footer>
  )
}
