export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chaos-Tic',
		repo: 'Lorenz',
	},
	urls: [
		'https://github.com/Chaos-Tic/Lorenz/releases/download/{github.rawTag}/Lorenz-Setup-x64.exe',
	],
});
