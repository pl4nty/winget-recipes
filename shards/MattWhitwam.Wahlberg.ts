export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matt-dx',
		repo: 'wahlberg',
	},
	urls: [
		'https://github.com/matt-dx/wahlberg/releases/download/v{version}/Wahlberg-windows-x64.zip',
	],
});
