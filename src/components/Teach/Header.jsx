import { ArrowLeft } from "lucide-react"

const Header = ({ onBack, backLabel }) => {
  return (
      <div className="mb-8 flex flex-col gap-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-ink-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-sm transition hover:bg-ink/5"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </button>
        <img
          src="/logo.jpg"
          alt="EJAZTECH.AI"
          className="h-16 w-16 rounded-full border border-ink-line object-cover"
        />
      </div>
  )
}

export default Header