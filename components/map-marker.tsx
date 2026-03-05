import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function MapMarker({ name, status, top, left }: { name: string, status: 'online' | 'offline', top: string, left: string }) {
  return (
    <div className="absolute z-50" style={{ top, left }}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="relative flex h-4 w-4 cursor-pointer">
              {status === 'online' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-4 w-4 border-2 border-white shadow-md ${status === 'online' ? 'bg-sky-500' : 'bg-zinc-400'}`}></span>
            </div>
          </TooltipTrigger>
          <TooltipContent className="bg-zinc-900 text-white border-none">
            <p className="text-xs font-bold">{name}</p>
            <p className="text-[10px] opacity-80">{status === 'online' ? 'Equipment Active' : 'Offline'}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}