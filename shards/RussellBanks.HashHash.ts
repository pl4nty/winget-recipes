export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'russellbanks',
		repo: 'HashHash',
	},
	urls: [
		'https://github.com/russellbanks/HashHash/releases/download/v{version}/HashHash-{version}.msi',
		'https://github.com/russellbanks/HashHash/releases/download/v{version}/HashHash-{version}.exe',
	],
});
