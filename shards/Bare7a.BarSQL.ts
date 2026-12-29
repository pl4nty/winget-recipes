export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bare7a',
		repo: 'BarSQL',
	},
	urls: [
		'https://github.com/Bare7a/BarSQL/releases/download/v{version}/BarSQL-amd64-installer.exe',
	],
});
