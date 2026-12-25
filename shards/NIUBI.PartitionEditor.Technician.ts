export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hdd-tool.com/js/ipp.js',
		regex: /version:\s*"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.hdd-tool.com/download/NPE_technician.exe'],
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.hdd-tool.com/version-history.html',
		regex: Anthelion.htmlRegex`<h2>Version ${version}</h2>[\s\S]*?(<ul>[\s\S]*?</ul>)`,
		releaseNotesUrl: 'https://www.hdd-tool.com/download.html',
		cleanup: false,
	}),
});
