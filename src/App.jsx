import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import AppLayout from "./pages/AppLayout"
import Home from "./pages/Home"
import Settings from "./pages/Settings"
import ToolRedirect from "./pages/ToolRedirect"
import { toolLinks } from "./config/toolLinks"

const EmailVerifier = () => <ToolRedirect label="Email Verifier" url={toolLinks.emailVerifier} />
const IceBreaker = () => <ToolRedirect label="Ice Breaker" url={toolLinks.iceBreaker} />
const AiEnrichment = () => <ToolRedirect label="AI Enrichment" url={toolLinks.aiEnrichment} />
const FindDomains = () => <ToolRedirect label="Find Domains" url={toolLinks.findDomains} />
const BulkCalendar = () => <ToolRedirect label="Bulk Calendar" url={toolLinks.bulkCalendar} />
const Campaign = () => <ToolRedirect label="Campaigns" url={toolLinks.campaign} />

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />

        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/campaign" element={<Campaign />} />
          <Route path="/campaign/:id" element={<Campaign />} />
          <Route path="/email-verifier" element={<EmailVerifier />} />
          <Route path="/ice-breaker" element={<IceBreaker />} />
          <Route path="/ai-enrichment" element={<AiEnrichment />} />
          <Route path="/find-domains" element={<FindDomains />} />
          <Route path="/bulk-calendar" element={<BulkCalendar />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
