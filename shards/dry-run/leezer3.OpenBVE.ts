export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leezer3',
		repo: 'OpenBVE',
	},
	urls: [
		'https://github.com/leezer3/OpenBVE/releases/download/{version}/openBVE-{version}-setup.exe',
	],
});
