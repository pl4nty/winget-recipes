export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nteract',
		repo: 'nteract',
		tagRegex: /-stable\.\d+$/,
	},
	urls: [
		'https://github.com/nteract/nteract/releases/download/{github.rawTag}/nteract-stable-windows-x64.exe',
	],
});
