export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'johnlng',
		repo: 'slickcmd',
	},
	urls: [
		'https://github.com/johnlng/slickcmd/releases/download/{github.rawTag}/slickcmd-{version}-x86_64-pc-windows-msvc.zip',
	],
});
