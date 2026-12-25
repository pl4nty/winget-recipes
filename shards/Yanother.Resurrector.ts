export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Maki-Daisuke',
		repo: 'resurrector',
	},
	urls: [
		'https://github.com/Maki-Daisuke/resurrector/releases/download/v{version}/resurrector-v{version}-windows-amd64.zip',
	],
});
