export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trzsz',
		repo: 'trzsz-go',
	},
	urls: [
		'https://github.com/trzsz/trzsz-go/releases/download/{github.rawTag}/trzsz_{version}_windows_aarch64.zip',
		'https://github.com/trzsz/trzsz-go/releases/download/{github.rawTag}/trzsz_{version}_windows_x86_64.zip',
		'https://github.com/trzsz/trzsz-go/releases/download/{github.rawTag}/trzsz_{version}_windows_i386.zip',
	],
});
