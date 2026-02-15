export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">SMB Ops</h1>
            <p className="text-sm text-gray-600">Operations Assessment</p>
          </div>
          <a
            href="https://www.smb-ops.com"
            className="text-sm text-gray-600 hover:text-gray-900 transition"
          >
            smb-ops.com
          </a>
        </div>
      </div>
    </header>
  )
}
