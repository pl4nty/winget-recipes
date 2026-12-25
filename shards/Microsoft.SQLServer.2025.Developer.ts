export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.microsoft.com/download/77dc60d3-0139-4dad-83c8-bb52ab22db01/SQL2025-SSEI-StdDev.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/77dc60d3-0139-4dad-83c8-bb52ab22db01/SQL2025-SSEI-StdDev.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		source: 'html',
		sourceUrl: 'https://learn.microsoft.com/sql/sql-server/sql-server-2025-release-notes',
		regex: /(<h2 id="upgrade"[\s\S]*?)(?=<h2 id="related-content")/i,
		releaseNotesUrl: 'https://learn.microsoft.com/sql/sql-server/sql-server-2025-release-notes',
		cleanup: false,
	},
});
