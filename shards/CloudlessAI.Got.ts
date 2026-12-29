export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cloudless-ai',
		repo: 'got',
	},
	urls: [
		'https://github.com/cloudless-ai/got/releases/download/v{version}/got-windows-x86_64.zip',
		'https://github.com/cloudless-ai/got/releases/download/v{version}/got-windows-aarch64.zip',
	],
});
