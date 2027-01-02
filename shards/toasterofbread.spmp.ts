export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toasterofbread',
		repo: 'spmp',
	},
	urls: [
		'https://github.com/toasterofbread/spmp/releases/download/v{version}/spmp-v{version}-windows-x86_64-installer.exe',
	],
});
