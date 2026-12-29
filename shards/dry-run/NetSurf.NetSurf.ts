export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.netsurf-browser.org/downloads/windows/',
		regex: /(\d+(?:\.\d+)+)-netsurf\.exe/i,
	},
	urls: [
		'https://download.netsurf-browser.org/netsurf/releases/pre-built/windows/{version}-netsurf.exe',
	],
});
