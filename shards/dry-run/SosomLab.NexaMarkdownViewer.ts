export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kiros33',
		repo: 'sosomlab-nexa-viewer',
	},
	urls: [
		'https://github.com/kiros33/sosomlab-nexa-viewer/releases/download/v{version}/NexaMarkdownViewer_{version}_x64-setup.exe',
	],
});
