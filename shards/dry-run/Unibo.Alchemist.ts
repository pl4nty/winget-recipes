export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlchemistSimulator',
		repo: 'Alchemist',
	},
	urls: [
		'https://github.com/AlchemistSimulator/Alchemist/releases/download/{version}/alchemist-{version}.msi',
	],
});
