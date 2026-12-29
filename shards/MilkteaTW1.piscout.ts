export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MilkteaTW1',
		repo: 'piscout',
	},
	urls: [
		'https://github.com/MilkteaTW1/piscout/releases/download/v{version}/piscout-setup.exe',
	],
});
