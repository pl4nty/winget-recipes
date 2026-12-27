export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pay-skill',
		repo: 'pay-cli',
	},
	urls: ['https://github.com/pay-skill/pay-cli/releases/download/v{version}/pay-windows-amd64.exe'],
});
