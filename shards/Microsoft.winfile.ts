export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'winfile',
	},
	urls: [
		'https://github.com/microsoft/winfile/releases/download/v{version}/Winfile_v{version}.zip',
	],
});
