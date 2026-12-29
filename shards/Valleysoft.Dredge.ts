export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mthalman',
		repo: 'dredge',
	},
	urls: [
		'https://github.com/mthalman/dredge/releases/download/v{version}/dredge-{version}-win-x64.exe',
		'https://github.com/mthalman/dredge/releases/download/v{version}/dredge-{version}-win-arm64.exe',
	],
});
