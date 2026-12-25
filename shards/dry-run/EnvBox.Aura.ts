export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NGLSL',
		repo: 'Aura',
	},
	urls: ['https://github.com/NGLSL/Aura/releases/download/v{version}/aura-setup.exe'],
});
