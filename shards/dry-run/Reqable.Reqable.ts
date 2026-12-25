export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'reqable',
		repo: 'reqable-app',
	},
	urls: [
		'https://github.com/reqable/reqable-app/releases/download/{version}/reqable-app-windows-x86_64.exe',
	],
});
