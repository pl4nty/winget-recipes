export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.smartbear.com/virtserver/docs/en/release-notes.html',
		regex: /"VirtServer\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.eviware.com/virtserver/{version}/VirtServer-x64-{version}.exe'],
});
