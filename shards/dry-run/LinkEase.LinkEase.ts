export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.linkease.com/downloads/client-version/',
		path: 'versions.0.version',
	},
	urls: [
		'https://fw.koolcenter.com/binary/LinkEase/Client/LinkEaseSetupWin32.exe',
		'https://fw.koolcenter.com/binary/LinkEase/Client/LinkEaseSetup.exe',
	],
});
