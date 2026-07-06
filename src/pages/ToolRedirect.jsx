import { useEffect } from "react"
import { ExternalLink } from "lucide-react"

export default function ToolRedirect({ label, url }) {
    useEffect(() => {
        window.location.replace(url)
    }, [url])

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <ExternalLink size={18} />
            </div>
            <div>
                <h1 className="text-lg font-semibold text-stone-900">Opening {label}</h1>
                <p className="text-sm text-stone-500 mt-1">
                    If it does not open automatically, use the button below.
                </p>
            </div>
            <a
                href={url}
                className="text-sm font-medium px-3.5 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors"
            >
                Open {label}
            </a>
        </div>
    )
}
