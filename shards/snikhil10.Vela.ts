export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snikhil-10',
		repo: 'Vela',
		tagRegex: /-preview$/,
	},
	urls: [
		'https://github.com/snikhil-10/Vela/releases/download/{github.rawTag}/Vela-Setup-{version}-x64.exe',
	],
});
