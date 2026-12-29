export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://reader.striata.com/downloads/Windows/32bit/striata-reader.msi',
		'https://reader.striata.com/downloads/Windows/64bit/striata-reader.msi',
	],
});
