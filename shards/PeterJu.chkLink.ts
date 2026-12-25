export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'peterju',
		repo: 'chkLink',
	},
	urls: [
		'https://github.com/peterju/chkLink/releases/download/v{version}/chklink-{version}-win-x64-setup.exe',
	],
});
