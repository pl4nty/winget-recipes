export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JonahZeng',
		repo: 'IIViewer',
	},
	urls: [
		'https://github.com/JonahZeng/IIViewer/releases/download/{github.rawTag}/IIViewer-{version}-win-amd64.exe',
		'https://github.com/JonahZeng/IIViewer/releases/download/{github.rawTag}/IIViewer-{version}-win-amd64.msi',
	],
});
