export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mentenaz',
		repo: 'mentenaz.Forge.Super',
	},
	urls: [
		'https://github.com/mentenaz/mentenaz.Forge.Super/releases/download/v{version}/Mentenaz-Forge-Super-x86_64.exe',
	],
});
