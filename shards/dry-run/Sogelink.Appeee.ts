export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.goconnectit.com/',
		regex: /\d+\.\d+-\d+\.\d+ZM\d+\.\d+,\d+\.\d+l-\.\d+,\d+\.\d+c-\d+\.\d+\.\d+-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://web.appeee.nl/Files/UpdateWinApp/appeee/AppeeeSetup.exe',
		'https://web.appeee.nl/Files/UpdateWinApp/appeee/AppeeeSetup.msi',
	],
});
