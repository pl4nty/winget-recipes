export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://the-sz.com/products/checksum/CheckSum.zip',
			nestedInstallerMatches: ['CheckSum.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://the-sz.com/products/checksum/CheckSum.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=checksum',
	},
	replace: true,
});
