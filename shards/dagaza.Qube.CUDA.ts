export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dagaza',
		repo: 'Qube',
	},
	urls: [
		'https://github.com/dagaza/Qube/releases/download/{github.rawTag}/Qube-{version}-cuda-Setup.exe',
	],
});
