export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devlooped',
		repo: 'ndx',
	},
	urls: [
		'https://github.com/devlooped/ndx/releases/download/{github.rawTag}/ndx-{version}-win-arm64.zip',
		'https://github.com/devlooped/ndx/releases/download/{github.rawTag}/ndx-{version}-win-x64.zip',
	],
});
