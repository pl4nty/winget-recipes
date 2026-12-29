export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prskr',
		repo: 'git-age',
	},
	urls: [
		'https://github.com/prskr/git-age/releases/download/v{version}/git-age_Windows_x86_64.zip',
		'https://github.com/prskr/git-age/releases/download/v{version}/git-age_Windows_arm64.zip',
	],
});
