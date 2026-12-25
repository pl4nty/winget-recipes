export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'molenzwiebel',
		repo: 'Deceive',
	},
	urls: [
		{
			url: 'https://github.com/molenzwiebel/Deceive/releases/download/v{version}/Deceive.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
