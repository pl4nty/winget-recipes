export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'invcble',
		repo: 'NoMoreBorder',
	},
	urls: [
		'https://github.com/invcble/NoMoreBorder/releases/download/{github.rawTag}/NoMoreBorder.exe',
	],
});
