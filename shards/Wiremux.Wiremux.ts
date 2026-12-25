export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wiremuxhq',
		repo: 'wiremux',
	},
	urls: [
		'https://github.com/wiremuxhq/wiremux/releases/download/{github.rawTag}/wiremux-x86_64-pc-windows-msvc.zip',
	],
});
