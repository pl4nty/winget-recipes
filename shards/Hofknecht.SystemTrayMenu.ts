export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://systemtraymenu.com/updates/releases.json',
		regex: /SystemTrayMenu-(\d+(?:\.\d+)+)-windows-x64\.zip/i,
	},
	urls: [
		'https://hofknecht.eu/systemtraymenu/download/{version}/SystemTrayMenu-{version}-windows-x64.zip',
	],
});
