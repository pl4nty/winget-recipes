export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.steunebrink.info/chkcpu.htm',
		regex: /HREF="(?<file>ckcpu\d+\.zip)">CHKCPU32 v(?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['http://www.steunebrink.info/{captures.file}'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.steunebrink.info/chkcpu.htm',
	},
});
