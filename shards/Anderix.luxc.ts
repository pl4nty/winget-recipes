export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anderix',
		repo: 'lux',
	},
	urls: [
		'https://github.com/anderix/lux/releases/download/{github.rawTag}/luxc-x86_64-pc-windows-msvc.zip',
	],
});
