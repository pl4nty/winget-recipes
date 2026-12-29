export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/download-center/',
		regex: /download\/Devolutions\.UniGetUI\.win-x64\.(\d+(?:\.\d+)+)\.0\.exe/i,
	},
	urls: [
		'https://cdn.devolutions.net/download/Devolutions.UniGetUI.win-x64.{version}.0.exe',
		'https://cdn.devolutions.net/download/Devolutions.UniGetUI.win-arm64.{version}.0.exe',
	],
});
