export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piers-sinclair',
		repo: 'cardpool',
	},
	urls: [
		'https://github.com/piers-sinclair/cardpool/releases/download/v{version}/cpool-win-x64.zip',
		'https://github.com/piers-sinclair/cardpool/releases/download/v{version}/cpool-win-arm64.zip',
	],
});
