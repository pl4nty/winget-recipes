export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'objz',
		repo: 'rmcl',
	},
	urls: [
		'https://github.com/objz/rmcl/releases/download/v{version}/mcl-launcher-x86_64-pc-windows-msvc.msi',
	],
});
