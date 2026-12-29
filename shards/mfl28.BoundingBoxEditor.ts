export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mfl28',
		repo: 'BoundingBoxEditor',
	},
	urls: [
		'https://github.com/mfl28/BoundingBoxEditor/releases/download/v{version}/boundingboxeditor-{version}.exe',
	],
});
