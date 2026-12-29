export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.oscium.com/Installers/inSSIDerLitePlus/inSSIDerSetup.exe'],
	replace: true,
});
