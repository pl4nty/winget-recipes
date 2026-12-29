export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.dymo.com/dymo/Software/Download%20Drivers/LabelWriter%20Print%20Server/Download/1/DYMOPrintServer_Win.exe',
	],
});
