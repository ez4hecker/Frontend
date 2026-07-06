const stripTrailingSlash = (value) => value?.replace(/\/+$/, "")

const pipelineBaseUrl = stripTrailingSlash(
    import.meta.env.VITE_PIPELINE_TOOLS_URL || "http://localhost:3000"
)

const workspaceUrl = (tool) =>
    `${pipelineBaseUrl}/workspace${tool ? `?tool=${encodeURIComponent(tool)}` : ""}`

export const toolLinks = {
    campaign: `${pipelineBaseUrl}/bulk-calendar`,
    bulkCalendar: `${pipelineBaseUrl}/bulk-calendar`,
    emailVerifier: `${pipelineBaseUrl}/email-verifier`,
    iceBreaker: workspaceUrl("enrichment"),
    aiEnrichment: workspaceUrl("enrichment"),
    findDomains: workspaceUrl("domainFinder"),
}
