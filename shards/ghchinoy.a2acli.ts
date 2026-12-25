export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ghchinoy',
		repo: 'a2acli',
	},
	urls: [
		'https://github.com/ghchinoy/a2acli/releases/download/{github.rawTag}/a2acli_Windows_arm64.zip',
		'https://github.com/ghchinoy/a2acli/releases/download/{github.rawTag}/a2acli_Windows_x86_64.zip',
	],
});
