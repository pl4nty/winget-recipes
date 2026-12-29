export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyperpolymath',
		repo: 'bunsenite',
	},
	urls: [
		'https://github.com/hyperpolymath/bunsenite/releases/download/{github.rawTag}/bunsenite-{github.rawTag}-x86_64-pc-windows-msvc.zip',
	],
});
