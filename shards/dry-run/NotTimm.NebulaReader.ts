export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NotTimm',
		repo: 'NebulaReader',
	},
	urls: [
		'https://github.com/NotTimm/NebulaReader/releases/download/v{version}/NebulaReader-{version}-windows-x64-setup.exe',
	],
});
