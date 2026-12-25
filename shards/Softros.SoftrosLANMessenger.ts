export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://messenger.softros.com/downloads/',
		regex: /Version:\s*(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.softros.com/SoftrosLANMessengerSetup.msi',
		'https://download.softros.com/SoftrosLANMessengerSetup.exe',
	],
});
