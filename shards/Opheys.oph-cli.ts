export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BuildmodeOne',
		repo: 'oph-cli',
	},
	urls: ['https://github.com/BuildmodeOne/oph-cli/releases/download/v{version}/oph-win32-x64.exe'],
});
