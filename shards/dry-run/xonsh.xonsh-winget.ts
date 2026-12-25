export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xonsh',
		repo: 'xonsh-winget',
	},
	urls: [
		'https://github.com/xonsh/xonsh-winget/releases/download/{version}/xonsh-{version}-win-x64-inno5-py313-setup.exe',
	],
});
