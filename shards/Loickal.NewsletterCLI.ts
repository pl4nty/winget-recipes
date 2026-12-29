export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loickal',
		repo: 'newsletter-cli',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/loickal/newsletter-cli/releases/download/v{version}/newsletter-cli_{version}_windows_arm64.zip',
		'https://github.com/loickal/newsletter-cli/releases/download/v{version}/newsletter-cli_{version}_windows_amd64.zip',
	],
});
