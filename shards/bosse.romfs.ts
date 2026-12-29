export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.accum.se/~bosse/',
		regex: /href="romfs\/romfs-(\d+)\.zip"/i,
	},
	urls: ['https://www.accum.se/~bosse/romfs/romfs-{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.accum.se/~bosse/',
	},
});
