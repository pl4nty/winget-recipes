export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '5rahim',
		repo: 'seanime',
	},
	urls: [
		'https://github.com/5rahim/seanime/releases/download/{github.rawTag}/seanime-denshi-{version}_Windows_x64.exe',
	],
});
