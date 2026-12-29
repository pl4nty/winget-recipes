export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.highrez.co.uk/downloads/xmbc_changelog.htm',
		regex: /><b>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dvps.highrez.co.uk/downloads/XMouseButtonControlSetup.{version}.exe',
		'https://dvps.highrez.co.uk/downloads/XMouseButtonControl%20{version}%20Portable.zip',
	],
});
