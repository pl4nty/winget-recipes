export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.east-tec.com/colorveil/colorveil-installer.exe',
		'https://download.east-tec.com/colorveil/colorveil-x64.msi',
	],
});
