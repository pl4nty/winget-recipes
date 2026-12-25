export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubepug',
		repo: 'kubepug',
	},
	urls: [
		'https://github.com/kubepug/kubepug/releases/download/{github.rawTag}/kubepug_windows_amd64.zip',
	],
});
