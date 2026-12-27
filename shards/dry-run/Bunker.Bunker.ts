export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wj1918',
		repo: 'bunker',
	},
	urls: [
		'https://github.com/wj1918/bunker/releases/download/v{version}/bunker-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
