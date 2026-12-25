export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'overlayeddev',
		repo: 'overlayed',
	},
	urls: [
		'https://github.com/overlayeddev/overlayed/releases/download/{github.rawTag}/Overlayed_{version}_x64_en-US.msi',
	],
});
