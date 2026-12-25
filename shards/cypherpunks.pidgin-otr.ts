export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://otr.cypherpunks.ca/',
		regex: /https:\/\/otr\.cypherpunks\.ca\/binaries\/windows\/pidgin\-otr\-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://otr.cypherpunks.ca/binaries/windows/pidgin-otr-{version}.exe'],
});
