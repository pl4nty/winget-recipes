export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jonas-lesage-be',
		repo: 'ccmb',
	},
	urls: [
		'https://github.com/jonas-lesage-be/ccmb/releases/download/v{version}/ccmb_{version}_windows_arm64.zip',
		'https://github.com/jonas-lesage-be/ccmb/releases/download/v{version}/ccmb_{version}_windows_amd64.zip',
	],
});
