export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vb-audio.com/Voicemeeter/vban.htm',
		regex: /\/VBANReceptor_v(?<major>\d)(?<minor>\d)(?<patch>\d)(?<build>\d)\.zip/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.{captures.build}',
	urls: [
		'https://download.vb-audio.com/Download_CABLE/VBANReceptor_v{captures.major}{captures.minor}{captures.patch}{captures.build}.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vb-audio.com/Voicemeeter/vban.htm',
	},
});
