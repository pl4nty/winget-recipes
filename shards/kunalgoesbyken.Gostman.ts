export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kunalgoesbyken',
		repo: 'gostman',
	},
	urls: [
		'https://github.com/kunalgoesbyken/gostman/releases/download/v{version}/Gostman-windows-amd64-user.exe',
		'https://github.com/kunalgoesbyken/gostman/releases/download/v{version}/Gostman-windows-amd64.exe',
	],
});
