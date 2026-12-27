export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'derekwisong',
		repo: 'datui',
	},
	urls: [
		'https://github.com/derekwisong/datui/releases/download/v{version}/datui-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
