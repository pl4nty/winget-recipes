export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://binaries.webex.com/WebexTeamsDesktop-Windows-VDI-gold-Production/20250815094908/WebexVDIPlugin.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://binaries.webex.com/WebexTeamsDesktop-Windows-VDI-gold-Production/20250815094908/WebexVDIPlugin.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://help.webex.com/en-us/article/ntp1us7/Webex-App-%7C-VDI-release-notes',
		regex: Anthelion.htmlRegex`(<h3[^>]*>[^<]*Webex App VDI version ${version}</h3>[\s\S]*?)(?=<h3[^>]*>[^<]*Webex App VDI version|</article>|<h2)`,
		releaseNotesUrl: 'https://help.webex.com/en-us/article/ntp1us7/Webex-App-%7C-VDI-release-notes',
		cleanup: false,
	}),
});
