export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mincowski',
		repo: 'klados',
	},
	urls: [
		'https://github.com/mincowski/klados/releases/download/v{version}/klados-{version}-setup.exe',
	],
});
