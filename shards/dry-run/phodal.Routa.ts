export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phodal',
		repo: 'routa',
	},
	urls: [
		'https://github.com/phodal/routa/releases/download/v{version}/Routa.Desktop_{version}_x64-setup.exe',
		'https://github.com/phodal/routa/releases/download/v{version}/Routa.Desktop_{version}_x64_en-US.msi',
	],
});
