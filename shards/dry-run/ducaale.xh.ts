export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ducaale',
		repo: 'xh',
	},
	urls: [
		'https://github.com/ducaale/xh/releases/download/v{version}/xh-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
