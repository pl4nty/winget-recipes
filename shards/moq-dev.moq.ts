export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moq-dev',
		repo: 'moq',
		method: 'api-list',
		tagRegex: /^moq-cli-v/,
	},
	urls: [
		'https://github.com/moq-dev/moq/releases/download/{github.rawTag}/{github.rawTag}-x86_64-pc-windows-msvc.zip',
	],
});
