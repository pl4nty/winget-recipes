export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dgl1231',
		repo: 'relay-baton',
	},
	urls: [
		'https://github.com/dgl1231/relay-baton/releases/download/v{version}/relay-baton-windows-x64.exe',
	],
});
