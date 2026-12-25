export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jtroo',
		repo: 'kanata',
	},
	urls: [
		'https://github.com/jtroo/kanata/releases/download/{github.rawTag}/windows-binaries-arm64.zip',
		'https://github.com/jtroo/kanata/releases/download/{github.rawTag}/windows-binaries-x64.zip',
	],
});
