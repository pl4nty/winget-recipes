export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getstation',
		repo: 'desktop-app',
	},
	urls: [
		'https://github.com/getstation/desktop-app/releases/download/v{version}/Station-v{version}-win-x64.exe',
	],
});
