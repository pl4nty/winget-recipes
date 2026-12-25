export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fujiapple852',
		repo: 'trippy',
	},
	urls: [
		'https://github.com/fujiapple852/trippy/releases/download/{github.rawTag}/trippy-{version}-x86_64-pc-windows-msvc.zip',
	],
});
