export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shadi-Alrashoodi',
		repo: 'booth',
	},
	urls: [
		'https://github.com/Shadi-Alrashoodi/booth/releases/download/v{version}/booth-{version}-setup.exe',
	],
});
