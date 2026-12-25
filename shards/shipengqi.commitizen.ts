export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shipengqi',
		repo: 'commitizen',
	},
	urls: [
		'https://github.com/shipengqi/commitizen/releases/download/v{version}/commitizen-v{version}-windows-amd64.zip',
	],
});
