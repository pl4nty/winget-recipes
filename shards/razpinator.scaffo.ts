export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'razpinator',
		repo: 'scaffo',
	},
	urls: [
		'https://github.com/razpinator/scaffo/releases/download/{github.rawTag}/scaffo_Windows_arm64.zip',
		'https://github.com/razpinator/scaffo/releases/download/{github.rawTag}/scaffo_Windows_x86_64.zip',
	],
});
