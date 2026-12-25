export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trzsz',
		repo: 'lrzsz',
	},
	urls: [
		'https://github.com/trzsz/lrzsz/releases/download/{github.rawTag}/lrzsz_{version}_windows_x86_64.zip',
	],
});
