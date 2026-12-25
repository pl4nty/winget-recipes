export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hickford',
		repo: 'git-credential-azure',
	},
	urls: [
		'https://github.com/hickford/git-credential-azure/releases/download/v{version}/git-credential-azure_{version}_windows_amd64.zip',
		'https://github.com/hickford/git-credential-azure/releases/download/v{version}/git-credential-azure_{version}_windows_arm64.zip',
	],
});
