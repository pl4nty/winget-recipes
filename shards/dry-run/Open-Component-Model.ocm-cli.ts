export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-component-model',
		repo: 'ocm',
	},
	urls: [
		'https://github.com/open-component-model/ocm/releases/download/v{version}/ocm-{version}-windows-amd64.zip',
		'https://github.com/open-component-model/ocm/releases/download/v{version}/ocm-{version}-windows-arm64.zip',
	],
});
