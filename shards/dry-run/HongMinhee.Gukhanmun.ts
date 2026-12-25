export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dahlia',
		repo: 'gukhanmun',
	},
	urls: [
		'https://github.com/dahlia/gukhanmun/releases/download/{version}/gukhanmun-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/dahlia/gukhanmun/releases/download/{version}/gukhanmun-{version}-aarch64-pc-windows-msvc.zip',
	],
});
