export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M-Igashi',
		repo: 'baken',
	},
	urls: [
		'https://github.com/M-Igashi/baken/releases/download/v{version}/headroom-v{version}-windows-x86_64.zip',
	],
});
