import { MapMarker } from "@/components/map-marker"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function WorldMapPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-300 p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="w-4 h-4 bg-black rounded-full inline-block"></span> World Map
        </h1>
        <span className="text-slate-600 font-medium">6F Map</span>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: Map Section */}
        <Card className="col-span-8 bg-slate-500/10 border-none shadow-md h-[600px] relative overflow-hidden">
          <CardHeader className="absolute top-0 w-full z-10">
            <CardTitle className="text-center text-slate-800 text-xl">World Map</CardTitle>
          </CardHeader>
          <CardContent className="p-0 h-full relative">
            {/* Map markers mimicking your design */}
            <MapMarker name="Beijing" status="online" top="35%" left="65%" />
            <MapMarker name="Shanghai" status="online" top="55%" left="75%" />
            <MapMarker name="Wuhan" status="online" top="60%" left="65%" />
            <MapMarker name="Chengdu" status="online" top="62%" left="45%" />
            <MapMarker name="Shenzhen" status="online" top="75%" left="62%" />
            <MapMarker name="Hsinchu" status="online" top="68%" left="82%" />
            <MapMarker name="Chupei" status="online" top="71%" left="83%" />
            <MapMarker name="Taipei" status="online" top="74%" left="84%" />
            <MapMarker name="Tainan" status="online" top="77%" left="81%" />
          </CardContent>
        </Card>

        {/* Right: Site & Project View */}
        <div className="col-span-4 space-y-6">
          <Card className="bg-slate-500/20 border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-slate-800">Site View</CardTitle>
              <div className="flex gap-2 mt-2">
                <Badge className="bg-red-500 hover:bg-red-600 text-white border-none rounded-full px-3">APB</Badge>
                <Badge className="bg-amber-400 hover:bg-amber-500 text-white border-none rounded-full px-3">TB</Badge>
                <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none rounded-full px-3">TV</Badge>
                <Badge className="bg-purple-400 hover:bg-purple-500 text-white border-none rounded-full px-3">AC</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 italic">Multi-color progress bars go here</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-500/20 border-none shadow-md">
             <CardHeader><CardTitle className="text-slate-800">Project View</CardTitle></CardHeader>
             <CardContent className="flex justify-center py-6">
                <div className="w-48 h-48 bg-white rounded-full shadow-sm" />
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}