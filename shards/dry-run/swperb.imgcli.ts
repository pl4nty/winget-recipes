export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swperb',
		repo: 'imgcli',
	},
	urls: ['https://github.com/swperb/imgcli/releases/download/v{version}/imgcli-windows-x86_64.zip'],
});
