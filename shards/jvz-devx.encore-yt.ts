export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jvz-devx',
		repo: 'encore-yt',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/jvz-devx/encore-yt/releases/download/v{version}/encore-yt-{version}-windows-x86_64-setup.exe',
	],
});
