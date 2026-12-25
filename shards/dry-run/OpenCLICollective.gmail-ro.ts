export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'gmail-ro',
	},
	urls: [
		'https://github.com/open-cli-collective/gmail-ro/releases/download/v{version}/gmail-ro_v{version}_windows_amd64.zip',
	],
});
