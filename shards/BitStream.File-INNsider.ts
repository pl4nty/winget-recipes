export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitstream.de/de-de/software/file-innsider/',
		regex: /File-INNsider_(\d+(?:\.\d+)+)_x64\.msi/i,
	},
	urls: [
		'https://bitstreamdownloads.blob.core.windows.net/file-innsider/{version}/File-INNsider_{version}_x64.msi',
	],
});
