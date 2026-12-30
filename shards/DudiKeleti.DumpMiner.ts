export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dudikeleti',
		repo: 'DumpMiner',
	},
	urls: [
		'https://github.com/dudikeleti/DumpMiner/releases/download/v{version}/DumpMiner_{version}_x64-setup.exe',
	],
});
