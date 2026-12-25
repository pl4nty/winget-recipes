export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'davidemaggi',
		repo: 'koncierge-ui',
	},
	urls: [
		'https://github.com/davidemaggi/koncierge-ui/releases/download/{github.rawTag}/KonciergeUI-setup-{version}.exe',
	],
});
