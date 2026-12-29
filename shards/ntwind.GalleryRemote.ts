export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/remote/gallery.html',
		regex: /\/download\/GalleryRemote_(?<version>\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/GalleryRemote_{version}-win-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ntwind.com/remote/gallery/what-is-new.html',
	},
});
