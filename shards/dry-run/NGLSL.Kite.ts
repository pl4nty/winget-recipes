export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NGLSL',
		repo: 'Kite',
	},
	urls: ['https://github.com/NGLSL/Kite/releases/download/v{version}/kite-setup.exe'],
});
