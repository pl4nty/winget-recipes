export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microglow.com.cn/',
		regex: /MicroGlow-Relay-([\d.]+)-Setup\.exe/i,
	},
	urls: [
		'https://www.microglow.com.cn/updates/relay/{version}/MicroGlow-Relay-{version}-Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/mazda6hk-coder/MicroGlow-Relay/releases/tag/v{version}',
	},
});
