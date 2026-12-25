export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'supersonic-app',
		repo: 'supersonic',
	},
	urls: [
		'https://github.com/supersonic-app/supersonic/releases/download/v{version}/Supersonic-{version}-windows-x64-installer.exe',
	],
});
