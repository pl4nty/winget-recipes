export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://cdn.investintech.com/download/InstallAble2ExtractPro.msi',
		'https://cdn.investintech.com/download/InstallAble2ExtractPro.exe',
	],
});
