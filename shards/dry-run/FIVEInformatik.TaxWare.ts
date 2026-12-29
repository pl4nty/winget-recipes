export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://update.taxware.ch/Installer/TaxWareSetupX86.msi',
		'https://update.taxware.ch/Installer/TaxWareSetupX64.msi',
	],
});
