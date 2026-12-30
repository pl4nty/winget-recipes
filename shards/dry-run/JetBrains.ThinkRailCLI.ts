export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thinkrail',
		repo: 'thinkrail',
	},
	urls: [
		'https://github.com/thinkrail/thinkrail/releases/download/v{version}/thinkrail-windows-x64.exe',
	],
});
