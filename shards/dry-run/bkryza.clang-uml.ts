export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bkryza',
		repo: 'clang-uml',
	},
	urls: [
		'https://github.com/bkryza/clang-uml/releases/download/{version}/clang-uml-{version}-win64.exe',
	],
});
