export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'throneproj',
		repo: 'Throne',
	},
	urls: [
		'https://github.com/throneproj/Throne/releases/download/{version}/Throne-{version}-windows-universal-installer.exe',
	],
});
