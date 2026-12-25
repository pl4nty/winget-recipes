export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openrundev',
		repo: 'openrun',
	},
	urls: [
		'https://github.com/openrundev/openrun/releases/download/v{version}/openrun-v{version}-windows-amd64.zip',
	],
});
