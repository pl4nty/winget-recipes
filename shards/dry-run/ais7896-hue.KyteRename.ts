export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ais7896-hue',
		repo: 'KyteRename',
	},
	urls: ['https://github.com/ais7896-hue/KyteRename/releases/download/v{version}/KyteRename_Setup_{version}.exe'],
});
