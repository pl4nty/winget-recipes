export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.xdiarys.com/windows/xdiarys-setup-v3.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.xdiarys.com/windows/xdiarys-setup-v3.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.xdiarys.com/updates',
		regex: Anthelion.htmlRegex`<div class=\"updates-version-tag\">v${version}</div>([\s\S]*?)(?=<div class=\"updates-release-row\"|<div class=\"updates-timeline-panel\")`,
		releaseNotesUrl: 'https://www.xdiarys.com/updates',
		cleanup: false,
	}),
});
