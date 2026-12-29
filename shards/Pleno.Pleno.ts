export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'otabekoff',
		repo: 'pleno',
	},
	urls: [
		'https://github.com/otabekoff/pleno/releases/download/v{version}/pleno-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
