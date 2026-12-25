export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PerryTS',
		repo: 'perry',
	},
	urls: [
		'https://github.com/PerryTS/perry/releases/download/{github.rawTag}/perry-windows-x86_64.zip',
	],
});
