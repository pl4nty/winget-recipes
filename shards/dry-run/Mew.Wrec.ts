export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mewisme',
		repo: 'wrec',
	},
	urls: [
		'https://github.com/mewisme/wrec/releases/download/v{version}/wrec-v{version}-windows-amd64.zip',
	],
});
