export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andrew-markin',
		repo: 'shprot',
	},
	urls: [
		'https://github.com/andrew-markin/shprot/releases/download/v{version}/Shprot-{version}.exe',
	],
});
