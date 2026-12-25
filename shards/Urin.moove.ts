export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'urin',
		repo: 'moove',
	},
	urls: [
		'https://github.com/urin/moove/releases/download/{github.rawTag}/moove-x86_64-pc-windows-msvc.zip',
	],
});
