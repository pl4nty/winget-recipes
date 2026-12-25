export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devmatteini',
		repo: 'dra',
	},
	urls: [
		'https://github.com/devmatteini/dra/releases/download/{version}/dra-{version}-x86_64-pc-windows-msvc.zip',
	],
});
