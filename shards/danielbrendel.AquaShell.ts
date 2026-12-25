export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danielbrendel',
		repo: 'dnyAquaShell',
	},
	urls: [
		'https://github.com/danielbrendel/dnyAquaShell/releases/download/v{version}/AquaShell_v{version}.zip',
	],
});
