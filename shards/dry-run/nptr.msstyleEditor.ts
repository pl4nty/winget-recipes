export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nptr',
		repo: 'msstyleEditor',
	},
	urls: ['https://github.com/nptr/msstyleEditor/releases/download/{version}/msstyleEditor.zip'],
});
