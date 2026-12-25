export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'oleg-shilo',
		repo: 'GC-Menu',
	},
	urls: ['https://github.com/oleg-shilo/GC-Menu/releases/download/{github.rawTag}/gc-menu.zip'],
});
