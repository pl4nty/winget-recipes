export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TiCodeX',
		repo: 'SQLSchemaCompare',
	},
	urls: [
		'https://github.com/TiCodeX/SQLSchemaCompare/releases/download/v{version}/SQLSchemaCompare-{version}.exe',
	],
});
