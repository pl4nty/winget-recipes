export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ransome1',
		repo: 'sleek',
	},
	urls: [
		'https://github.com/ransome1/sleek/releases/download/v{version}/sleek-{version}-win-Setup.exe',
		'https://github.com/ransome1/sleek/releases/download/v{version}/sleek-{version}-win.exe',
	],
});
