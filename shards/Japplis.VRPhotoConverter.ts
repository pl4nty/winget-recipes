export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/virtual-reality/vr-photo-converter/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/virtual-reality/vr-photo-converter/versions/VRPhotoConverter-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/virtual-reality/vr-photo-converter/changes.txt',
	},
});
