export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mystiqpilot',
		repo: 'show-me',
	},
	urls: [
		'https://github.com/mystiqpilot/show-me/releases/download/v{version}/show-me-{version}-windows-x86_64-winget.zip',
	],
});
