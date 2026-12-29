export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dissimilis',
		repo: 'FlashTester',
	},
	urls: [
		'https://github.com/Dissimilis/FlashTester/releases/download/v{version}/flashtester.exe',
	],
});
