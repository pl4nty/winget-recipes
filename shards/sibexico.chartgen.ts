export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sibexico',
		repo: 'chartgen',
	},
	urls: [
		'https://github.com/sibexico/chartgen/releases/download/v{version}/chartgen-windows-x86_64-v{version}.exe',
	],
});
