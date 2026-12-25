export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'livebook-dev',
		repo: 'livebook',
	},
	urls: [
		'https://github.com/livebook-dev/livebook/releases/download/{github.rawTag}/Livebook-windows-x64.exe',
	],
});
