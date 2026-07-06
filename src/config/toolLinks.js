const stripTrailingSlash = (value) => value?.replace(/\/+$/, "")

const pipelineBaseUrl = stripTrailingSlash(
    import.meta.env.VITE_PIPELINE_TOOLS_URL || "http://localhost:3000"
)

const bulkCalendarBaseUrl = stripTrailingSlash(
    import.meta.env.VITE_BULK_CALENDAR_URL || "http://localhost:3001"
)

const workspaceUrl = (tool) =>
    `${pipelineBaseUrl}/workspace${tool ? `?tool=${encodeURIComponent(tool)}` : ""}`

export const toolLinks = {
    campaign: `${bulkCalendarBaseUrl}/campaign`,
    bulkCalendar: bulkCalendarBaseUrl,
    emailVerifier: workspaceUrl("emailVerifier"),
    iceBreaker: workspaceUrl("enrichment"),
    aiEnrichment: workspaceUrl("enrichment"),
    findDomains: workspaceUrl("domainFinder"),
}
