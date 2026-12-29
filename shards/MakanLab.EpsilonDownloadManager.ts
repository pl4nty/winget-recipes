export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makan20042002',
		repo: 'Epsilon-Download-Manager',
	},
	urls: [
		'https://github.com/makan20042002/Epsilon-Download-Manager/releases/download/v{version}/EpsilonDownloadManager-{version}-Setup.exe',
	],
});
