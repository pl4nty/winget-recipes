export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattenarle10',
		repo: 'markamd',
	},
	urls: [
		'https://github.com/mattenarle10/markamd/releases/download/v{version}/marka.md_{version}_x64-setup.exe',
		'https://github.com/mattenarle10/markamd/releases/download/v{version}/marka.md_{version}_x64_en-US.msi',
	],
});
