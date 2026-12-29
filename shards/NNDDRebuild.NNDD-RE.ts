export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NNDD-Rebuild',
		repo: 'NNDD-RE',
	},
	urls: [
		'https://github.com/NNDD-Rebuild/NNDD-RE/releases/download/v{version}/NNDD-RE-{version}-setup.exe',
	],
});
