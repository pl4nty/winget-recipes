export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		'https://reader.striata.com/downloads/Windows/32bit/striata-reader.exe',
		'https://reader.striata.com/downloads/Windows/64bit/striata-reader.exe',
	],
});
