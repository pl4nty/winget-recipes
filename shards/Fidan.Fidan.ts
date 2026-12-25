export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fidan-lang',
		repo: 'fidan',
	},
	urls: [
		'https://github.com/fidan-lang/fidan/releases/download/{github.rawTag}/fidan_windows_bootstrap_v{version}.exe',
	],
});
