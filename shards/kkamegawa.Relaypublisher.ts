export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kkamegawa',
		repo: 'Relaypublisher',
	},
	urls: [
		'https://github.com/kkamegawa/Relaypublisher/releases/download/{github.rawTag}/relaypublisher-{version}-win-arm64.zip',
		'https://github.com/kkamegawa/Relaypublisher/releases/download/{github.rawTag}/relaypublisher-{version}-win-x64.zip',
	],
});
