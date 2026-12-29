export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idawud',
		repo: 'ShelfMD',
	},
	urls: [
		'https://github.com/idawud/ShelfMD/releases/download/v{version}/ShelfMD_{version}_x64-setup.exe',
		'https://github.com/idawud/ShelfMD/releases/download/v{version}/ShelfMD_{version}_x64_en-US.msi',
	],
});
