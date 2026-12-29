export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Feel11ng',
		repo: 'ExitEcho',
	},
	urls: [
		'https://github.com/Feel11ng/ExitEcho/releases/download/v{version}/ExitEcho-x64.zip',
	],
});
