export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alymurtza',
		repo: 'mascot',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/alymurtza/mascot/releases/download/{github.rawTag}/Mascot-Downloader-Setup.exe',
	],
});
