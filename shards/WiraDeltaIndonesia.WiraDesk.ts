export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wiradeltaid',
		repo: 'wira-desk',
	},
	urls: [
		'https://github.com/wiradeltaid/wira-desk/releases/download/v{version}/WiraDesk-{version}-x64-setup.exe',
	],
});
