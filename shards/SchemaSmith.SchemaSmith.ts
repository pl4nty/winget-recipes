export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Schema-Smith',
		repo: 'SchemaSmith',
	},
	urls: [
		'https://github.com/Schema-Smith/SchemaSmith/releases/download/v{version}/SchemaSmith-{version}-win-x64.zip',
		'https://github.com/Schema-Smith/SchemaSmith/releases/download/v{version}/SchemaSmith-{version}-win-arm64.zip',
	],
});
