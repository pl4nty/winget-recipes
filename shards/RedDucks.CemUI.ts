export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jonbarrow',
		repo: 'CemUI',
	},
	urls: [
		'https://github.com/jonbarrow/CemUI/releases/download/{github.rawTag}/CemUI.Setup.{version}.exe',
	],
});
