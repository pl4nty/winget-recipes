export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dbgate',
		repo: 'dbgate',
	},
	urls: [
		'https://github.com/dbgate/dbgate/releases/download/v{version}/dbgate-{version}-win.exe',
		'https://github.com/dbgate/dbgate/releases/download/v{version}/dbgate-{version}-win_x64.exe',
		'https://github.com/dbgate/dbgate/releases/download/v{version}/dbgate-{version}-win_arm64.exe',
	],
});
