export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'canact',
		repo: 'canact',
	},
	urls: [
		'https://github.com/canact/canact/releases/download/{github.rawTag}/canact-x86_64-pc-windows-msvc.zip',
	],
});
