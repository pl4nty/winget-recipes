export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yveslaurentcreton',
		repo: 'CretSpec',
	},
	urls: [
		'https://github.com/yveslaurentcreton/CretSpec/releases/download/v{version}/cretspec-{version}-x86_64-pc-windows-msvc.zip',
	],
});
