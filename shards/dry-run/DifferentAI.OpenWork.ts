export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'different-ai',
		repo: 'openwork',
	},
	urls: [
		'https://github.com/different-ai/openwork/releases/download/v{version}/openwork-cloud-win-x64-{version}.exe',
	],
});
