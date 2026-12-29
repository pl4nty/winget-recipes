export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chaos-Tic',
		repo: 'Lyapunov',
	},
	urls: [
		'https://github.com/Chaos-Tic/Lyapunov/releases/download/v{version}/Lyapunov-Setup-x64.exe',
	],
});
