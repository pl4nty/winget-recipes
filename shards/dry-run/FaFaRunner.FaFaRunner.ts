export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fafarunner',
		repo: 'fafarunner',
	},
	urls: [
		'https://github.com/fafarunner/fafarunner/releases/download/v{version}/fafarunner-{version}-windows-x64-en-US.msi',
		'https://github.com/fafarunner/fafarunner/releases/download/v{version}/fafarunner-{version}-windows-arm64-en-US.msi',
		'https://github.com/fafarunner/fafarunner/releases/download/v{version}/fafarunner-{version}-windows-x64-zh-CN.msi',
		'https://github.com/fafarunner/fafarunner/releases/download/v{version}/fafarunner-{version}-windows-arm64-zh-CN.msi',
	],
});
