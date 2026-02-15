export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">
            © 2026 SMB Ops. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a
              href="https://www.smb-ops.com"
              className="text-sm text-gray-600 hover:text-gray-900 transition"
            >
              Website
            </a>
            <a
              href="https://www.smb-ops.com/pricing"
              className="text-sm text-gray-600 hover:text-gray-900 transition"
            >
              Pricing
            </a>
            <a
              href="https://cal.com/smb-ops/30min"
              className="text-sm text-gray-600 hover:text-gray-900 transition"
            >
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
