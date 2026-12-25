export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JordanCoin',
		repo: 'docmap',
	},
	urls: [
		'https://github.com/JordanCoin/docmap/releases/download/{github.rawTag}/docmap_{version}_windows_amd64.zip',
	],
});
