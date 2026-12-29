export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BoazCohenJ',
		repo: 'MntWatch',
	},
	urls: [
		'https://github.com/BoazCohenJ/MntWatch/releases/download/v{version}/MntWatch.exe',
	],
});
