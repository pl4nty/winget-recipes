export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dev.damtech.it/damtechwinpassgen/EXE/DaMtechPasswordGeneratorInstaller.msi'],
	state: {
		source: 'response-header',
		url: 'https://dev.damtech.it/damtechwinpassgen/EXE/DaMtechPasswordGeneratorInstaller.msi',
		header: 'last-modified',
	},
	replace: true,
});
