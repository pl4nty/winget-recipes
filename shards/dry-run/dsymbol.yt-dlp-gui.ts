export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dsymbol',
		repo: 'yt-dlp-gui',
	},
	urls: ['https://github.com/dsymbol/yt-dlp-gui/releases/download/{version}/yt-dlp-gui-win64.zip'],
});
