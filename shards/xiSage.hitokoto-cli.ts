export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiSage',
		repo: 'hitokoto-cli',
	},
	urls: [
		'https://github.com/xiSage/hitokoto-cli/releases/download/v{version}/hitokoto-win-x86.zip',
		'https://github.com/xiSage/hitokoto-cli/releases/download/v{version}/hitokoto-win-x64.zip',
		'https://github.com/xiSage/hitokoto-cli/releases/download/v{version}/hitokoto-win-arm64.zip',
	],
});
