import { Link } from 'react-router-dom'

function AuthHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-alpha-border bg-alpha-white pt-[env(safe-area-inset-top)] lg:static lg:border-0 lg:bg-transparent lg:pt-0">
      <div className="flex h-14 items-center justify-between px-4 lg:h-auto lg:justify-end lg:px-0">
        <Link
          to="/"
          aria-label="AlphaSync home"
          className="text-base font-semibold tracking-tight text-alpha-navy lg:hidden"
        >
          AlphaSync
        </Link>
      </div>
    </header>
  )
}

export default AuthHeader
