export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microglow.com.cn/',
		regex: /MicroGlow-Relay-([\d.]+)-Setup\.exe/i,
	},
	urls: [
		'https://www.microglow.com.cn/updates/relay/{version}/MicroGlow-Relay-{version}-Setup.exe',
	],
});
