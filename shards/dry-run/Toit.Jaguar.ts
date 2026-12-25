export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toitlang',
		repo: 'jaguar',
	},
	urls: ['https://github.com/toitlang/jaguar/releases/download/v{version}/jag_installer_x64.exe'],
});
