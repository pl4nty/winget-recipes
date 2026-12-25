export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'babyworm',
		repo: 'video-viewer',
	},
	urls: [
		'https://github.com/babyworm/video-viewer/releases/download/v{version}/video-viewer-v{version}-windows-x86_64.zip',
	],
});
