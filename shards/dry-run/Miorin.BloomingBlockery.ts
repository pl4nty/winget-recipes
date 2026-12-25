export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'photonfoxlime',
		repo: 'bb',
	},
	urls: [
		'https://github.com/photonfoxlime/bb/releases/download/v{version}/blooming-blockery-x86_64-pc-windows-msvc.msi',
	],
});
