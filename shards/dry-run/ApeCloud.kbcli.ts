export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'apecloud',
		repo: 'kbcli',
	},
	urls: ['https://github.com/apecloud/kbcli/releases/download/v{version}/kbcli.exe'],
});
