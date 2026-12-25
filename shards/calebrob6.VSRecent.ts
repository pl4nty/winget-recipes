export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'calebrob6',
		repo: 'vsrecent',
	},
	urls: [
		'https://github.com/calebrob6/vsrecent/releases/download/{github.rawTag}/vsrecent-win-arm64.exe',
		'https://github.com/calebrob6/vsrecent/releases/download/{github.rawTag}/vsrecent-win-x64.exe',
	],
});
