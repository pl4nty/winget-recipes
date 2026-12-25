export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VirusTotal',
		repo: 'vt-cli',
	},
	urls: ['https://github.com/VirusTotal/vt-cli/releases/download/{version}/Windows64.zip'],
});
