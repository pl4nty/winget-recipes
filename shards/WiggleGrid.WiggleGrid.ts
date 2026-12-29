export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wigglegrid.com/',
		regex: /updates\/WiggleGrid_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://wigglegrid.com/updates/WiggleGrid_{version}_x64-setup.exe'],
});
