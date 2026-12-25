export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hickford',
		repo: 'git-credential-oauth',
	},
	urls: [
		'https://github.com/hickford/git-credential-oauth/releases/download/v{version}/git-credential-oauth_{version}_windows_386.zip',
		'https://github.com/hickford/git-credential-oauth/releases/download/v{version}/git-credential-oauth_{version}_windows_amd64.zip',
		'https://github.com/hickford/git-credential-oauth/releases/download/v{version}/git-credential-oauth_{version}_windows_arm64.zip',
	],
});
