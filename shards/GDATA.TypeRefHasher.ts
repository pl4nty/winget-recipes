export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GDATASoftwareAG',
		repo: 'TypeRefHasher',
	},
	urls: [
		'https://github.com/GDATASoftwareAG/TypeRefHasher/releases/download/{github.rawTag}/trh.msi',
	],
});
