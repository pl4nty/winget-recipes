export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JetBrains',
		repo: 'thinkrail',
	},
	urls: [
		'https://github.com/JetBrains/thinkrail/releases/download/v{version}/thinkrail-windows-x64.exe',
	],
});
