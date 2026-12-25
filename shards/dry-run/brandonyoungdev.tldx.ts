export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'brandonyoungdev',
		repo: 'tldx',
	},
	urls: [
		'https://github.com/brandonyoungdev/tldx/releases/download/v{version}/tldx_{version}_windows_amd64.zip',
		'https://github.com/brandonyoungdev/tldx/releases/download/v{version}/tldx_{version}_windows_arm64.zip',
	],
});
