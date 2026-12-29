export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Qu-Bi',
		repo: 'QBrowse',
	},
	urls: [
		'https://github.com/Qu-Bi/QBrowse/releases/download/v{version}/QBrowse-Setup-{version}-x64.exe',
	],
});
