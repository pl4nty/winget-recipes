export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://gbl.his.arc.azure.com/azcmagent/latest/AzureConnectedMachineAgent.msi'],
	state: {
		source: 'response-header',
		url: 'https://gbl.his.arc.azure.com/azcmagent/latest/AzureConnectedMachineAgent.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: ({ version }) => {
		// Headings leave out the trailing version parts.
		const heading = version.split('.').reduceRight((rest, part) => `${part}(?:\\.${rest})?`);

		return {
			source: 'html',
			sourceUrl: 'https://learn.microsoft.com/azure/azure-arc/servers/agent-release-notes',
			regex: new RegExp(
				String.raw`<h2 id="[^"]*">Version ${heading} - [^<]*</h2>([\s\S]*?)(?=<h2)`,
				'i',
			),
			releaseNotesUrl: 'https://learn.microsoft.com/azure/azure-arc/servers/agent-release-notes',
			cleanup: false,
		};
	},
});
