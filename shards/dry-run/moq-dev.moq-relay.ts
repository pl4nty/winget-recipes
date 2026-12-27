export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moq-dev',
		repo: 'moq',
		method: 'api-list',
		tagRegex: /^moq-relay-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/moq-dev/moq/releases/download/{github.rawTag}/moq-relay-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
