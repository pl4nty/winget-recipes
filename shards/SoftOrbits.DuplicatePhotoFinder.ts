export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/duplicate-photo-finder/',
		regex: /"\s*version="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/DuplicatePhotoFinder.exe'],
});
