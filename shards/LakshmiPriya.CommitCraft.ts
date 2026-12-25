export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lakshmipriya03-R',
		repo: 'commitcraft',
	},
	urls: [
		'https://github.com/lakshmipriya03-R/commitcraft/releases/download/{github.rawTag}/commitcraft_windows_amd64.zip',
		'https://github.com/lakshmipriya03-R/commitcraft/releases/download/{github.rawTag}/commitcraft_windows_arm64.zip',
	],
});
