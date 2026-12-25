export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://sourceforge.net/projects/iso-creator-cs/files/iso-creator-cs/binary-installer/IsoCreator.msi/download',
	],
	state: {
		source: 'response-header',
		url: 'https://sourceforge.net/projects/iso-creator-cs/files/iso-creator-cs/binary-installer/IsoCreator.msi/download',
		header: 'last-modified',
	},
	replace: true,
});
