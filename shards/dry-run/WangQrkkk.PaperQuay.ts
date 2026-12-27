export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WangQrkkk',
		repo: 'PaperQuay',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/WangQrkkk/PaperQuay/releases/download/{github.rawTag}/PaperQuay-{version}-win-x64.exe',
		'https://github.com/WangQrkkk/PaperQuay/releases/download/{github.rawTag}/PaperQuay-{version}-win-x64.msi',
	],
});
