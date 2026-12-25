export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RocketResearch-Inc',
		repo: 'compair-cli',
	},
	urls: [
		'https://github.com/RocketResearch-Inc/compair-cli/releases/download/v{version}/compair_{version}_windows_amd64.zip',
		'https://github.com/RocketResearch-Inc/compair-cli/releases/download/v{version}/compair_{version}_windows_arm64.zip',
	],
});
