export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eigent-ai',
		repo: 'eigent',
	},
	urls: [
		'https://github.com/eigent-ai/eigent/releases/download/v{version}/Eigent.Setup.{version}.exe',
	],
});
