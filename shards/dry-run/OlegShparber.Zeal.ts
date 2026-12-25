export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zealdocs',
		repo: 'zeal',
	},
	urls: [
		'https://github.com/zealdocs/zeal/releases/download/v{version}/zeal-{version}-windows-x64.msi',
		'https://github.com/zealdocs/zeal/releases/download/v{version}/zeal-{version}-windows-arm64.msi',
	],
});
