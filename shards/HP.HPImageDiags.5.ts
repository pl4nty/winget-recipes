export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ftp.hp.com/pub/idr/ImageDiags5/ImageDiags.exe'],
	state: {
		source: 'response-header',
		url: 'https://ftp.hp.com/pub/idr/ImageDiags5/ImageDiags.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://ftp.hp.com/pub/caps-softpaq/cmit/support/HP_ImageDiags.html#:~:text=VERSION-,5.0.0.26,-Release',
	},
	replace: true,
});
