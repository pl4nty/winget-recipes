export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'garylumsden',
		repo: 'copilocal',
	},
	urls: [
		'https://github.com/garylumsden/copilocal/releases/download/v{version}/copilocal-win-x64.exe',
		'https://github.com/garylumsden/copilocal/releases/download/v{version}/copilocal-win-arm64.exe',
	],
});
