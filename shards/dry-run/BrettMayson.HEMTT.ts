export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hemtt',
		repo: 'launcher',
	},
	urls: ['https://github.com/hemtt/launcher/releases/download/v{version}/windows-x64.zip'],
});
