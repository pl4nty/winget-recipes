export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omniedgeio',
		repo: 'omniedge',
	},
	urls: [
		'https://github.com/omniedgeio/omniedge/releases/download/v{version}/omniedge-cli-{version}-windows-x64.zip',
	],
});
