export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'libgenapps',
		repo: 'LibgenDesktop',
	},
	urls: [
		'https://github.com/libgenapps/LibgenDesktop/releases/download/{version}/LibgenDesktop.Setup.32-bit.msi',
		'https://github.com/libgenapps/LibgenDesktop/releases/download/{version}/LibgenDesktop.Setup.64-bit.msi',
	],
});
