export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PierreEbele',
		repo: 'cadenas',
	},
	urls: [
		'https://github.com/PierreEbele/cadenas/releases/download/v{version}/cadenas-v{version}-windows-x64.exe',
	],
});
