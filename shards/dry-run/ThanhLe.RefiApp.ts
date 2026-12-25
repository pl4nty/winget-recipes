export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thanhlmm',
		repo: 'refi-app',
	},
	urls: [
		'https://github.com/thanhlmm/refi-app/releases/download/v{version}/Refi-App-Setup-{version}.exe',
	],
});
