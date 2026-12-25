export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ilovevideoeditor',
		repo: 'cli',
	},
	urls: [
		'https://github.com/ilovevideoeditor/cli/releases/download/{github.rawTag}/ilovevideoeditor-windows-x64.exe',
	],
});
