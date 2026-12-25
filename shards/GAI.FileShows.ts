export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://webpath.iche2.com/app/fileshows/download.json',
		path: 'windows.Official.ver',
	},
	urls: ['https://webpath.iche2.com/release/FileShows-{version}-Setup.exe'],
});
