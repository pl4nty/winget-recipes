export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adeotek',
		repo: 'moca',
	},
	urls: [
		'https://github.com/adeotek/moca/releases/download/v{version}/moca-v{version}-windows-amd64.zip',
		'https://github.com/adeotek/moca/releases/download/v{version}/moca-v{version}-windows-arm64.zip',
	],
});
