export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'typst',
		repo: 'typst',
	},
	urls: [
		'https://github.com/typst/typst/releases/download/v{version}/typst-x86_64-pc-windows-msvc.zip',
		'https://github.com/typst/typst/releases/download/v{version}/typst-aarch64-pc-windows-msvc.zip',
	],
});
