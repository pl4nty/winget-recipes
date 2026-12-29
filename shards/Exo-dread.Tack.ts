export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Exo-dread',
		repo: 'tack',
	},
	urls: [
		'https://github.com/Exo-dread/tack/releases/download/v{version}/Tack-{version}-setup.exe',
	],
});
