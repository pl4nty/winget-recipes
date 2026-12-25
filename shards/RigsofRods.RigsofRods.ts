export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RigsOfRods',
		repo: 'rigs-of-rods',
	},
	urls: [
		'https://github.com/RigsOfRods/rigs-of-rods/releases/download/{version}/rigs-of-rods-{version}.exe',
	],
});
