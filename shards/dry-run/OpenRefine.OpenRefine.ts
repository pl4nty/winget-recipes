export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenRefine',
		repo: 'OpenRefine',
	},
	urls: [
		'https://github.com/OpenRefine/OpenRefine/releases/download/{version}/openrefine-win-with-java-installer-{version}.exe',
	],
});
