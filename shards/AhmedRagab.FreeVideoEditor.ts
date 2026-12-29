export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ahmed41022',
		repo: 'free-video-editor',
	},
	urls: [
		'https://github.com/Ahmed41022/free-video-editor/releases/download/v{version}/FreeVideoEditor-Setup-{version}.exe',
	],
});
