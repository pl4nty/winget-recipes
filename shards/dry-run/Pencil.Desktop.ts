export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'highagency',
		repo: 'pencil-desktop-releases',
	},
	urls: [
		'https://github.com/highagency/pencil-desktop-releases/releases/download/v{version}/Pencil-{version}-win-x64.exe',
		'https://github.com/highagency/pencil-desktop-releases/releases/download/v{version}/Pencil-{version}-win-arm64.exe',
	],
});
