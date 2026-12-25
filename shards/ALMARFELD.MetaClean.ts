export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'MetaClean',
	},
	urls: [
		'https://github.com/AlinTibi/MetaClean/releases/download/{github.rawTag}/MetaClean-v{version}-win-x64.zip',
	],
});
