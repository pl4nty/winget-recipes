export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RubenKremer',
		repo: 'NubRub',
	},
	urls: [
		'https://github.com/RubenKremer/NubRub/releases/download/{github.rawTag}/NubRub-{version}.msi',
	],
});
