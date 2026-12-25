export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koush',
		repo: 'vysor.io',
	},
	urls: [
		'https://github.com/koush/vysor.io/releases/download/v{version}/Vysor-{version}.Setup.exe',
	],
});
