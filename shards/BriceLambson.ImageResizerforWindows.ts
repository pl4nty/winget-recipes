export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bricelam',
		repo: 'ImageResizer',
	},
	urls: [
		'https://github.com/bricelam/ImageResizer/releases/download/{github.rawTag}/ImageResizerSetup-{version}.exe',
	],
});
