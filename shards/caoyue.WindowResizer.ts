export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caoyue',
		repo: 'WindowResizer',
	},
	urls: [
		'https://github.com/caoyue/WindowResizer/releases/download/{github.rawTag}/WindowResizer-{version}.exe',
	],
});
