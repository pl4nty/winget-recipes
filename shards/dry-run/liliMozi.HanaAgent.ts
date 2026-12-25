export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liliMozi',
		repo: 'openhanako',
	},
	urls: [
		'https://github.com/liliMozi/openhanako/releases/download/v{version}/HanaAgent-{version}-Windows-x64.exe',
	],
});
