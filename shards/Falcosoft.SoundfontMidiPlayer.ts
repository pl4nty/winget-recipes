export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://falcosoft.hu/softwares.html',
		regex:
			/href="(?<file>midiplayer_\d+_bse\.zip)">Soundfont Midi Player (?<version>\d+(?:\.\d+)+) Bassmidi/i,
	},
	version: '{version}.0',
	urls: ['https://falcosoft.hu/{captures.file}'],
	releaseNotes: {
		releaseNotesUrl: 'https://falcosoft.hu/softwares.html#midiplayer',
	},
});
