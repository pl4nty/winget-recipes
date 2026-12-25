export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://files.nfc-tag-shop.de/NFC21%20Tools/Tools/Tools.zip',
			nestedInstallerMatches: ['NFC21-Tool.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://files.nfc-tag-shop.de/NFC21%20Tools/Tools/Tools.zip',
		header: 'etag',
	},
	replace: true,
});
