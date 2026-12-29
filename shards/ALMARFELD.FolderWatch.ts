export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'FolderWatch',
	},
	urls: [
		'https://github.com/AlinTibi/FolderWatch/releases/download/v{version}/FolderWatch-v{version}-win-x64.zip',
	],
});
