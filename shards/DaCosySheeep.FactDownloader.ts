export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DaCosySheeep',
		repo: 'FactDownloader',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/DaCosySheeep/FactDownloader/releases/download/{github.rawTag}/factdownloader-{version}-setup.exe',
	],
});
