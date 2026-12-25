export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arnica',
		repo: 'depsguard',
	},
	urls: [
		'https://github.com/arnica/depsguard/releases/download/v{version}/depsguard-x86_64-pc-windows-msvc.zip',
	],
});
