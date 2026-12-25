export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kessriga',
		repo: 'flamberge',
	},
	urls: [
		'https://github.com/kessriga/flamberge/releases/download/v{version}/flamberge-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
