export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poooi',
		repo: 'poi',
	},
	urls: ['https://github.com/poooi/poi/releases/download/{github.rawTag}/poi-setup-{version}.exe'],
});
