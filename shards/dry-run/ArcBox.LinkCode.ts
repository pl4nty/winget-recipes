export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arcboxlabs',
		repo: 'linkcode',
	},
	urls: [
		'https://github.com/arcboxlabs/linkcode/releases/download/v{version}/LinkCode-{version}-x64.exe',
		'https://github.com/arcboxlabs/linkcode/releases/download/v{version}/LinkCode-{version}-arm64.exe',
	],
});
