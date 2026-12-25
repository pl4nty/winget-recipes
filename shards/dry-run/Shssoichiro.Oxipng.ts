export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxipng',
		repo: 'oxipng',
	},
	urls: [
		'https://github.com/oxipng/oxipng/releases/download/v{version}/oxipng-{version}-i686-pc-windows-msvc.zip',
		'https://github.com/oxipng/oxipng/releases/download/v{version}/oxipng-{version}-x86_64-pc-windows-msvc.zip',
	],
});
