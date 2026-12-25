export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'whiteducksoftware',
		repo: 'azctx',
	},
	urls: [
		'https://github.com/whiteducksoftware/azctx/releases/download/{github.rawTag}/azctx_Windows_arm64.zip',
		'https://github.com/whiteducksoftware/azctx/releases/download/{github.rawTag}/azctx_Windows_x86_64.zip',
	],
});
