export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'colitu',
		repo: 'windows',
	},
	urls: [
		'https://github.com/colitu/windows/releases/download/v{version}/ColituVPN-Setup-{version}-x64.exe',
	],
});
