export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://inibuilds.com/pages/inimanager-v2',
		regex: /website\/manager\/iniManager-(\d+(?:\.\d+)+)\+Setup\.exe/i,
	},
	urls: [
		'https://inibuilds.s3.eu-west-1.amazonaws.com/website/manager/iniManager-{version}+Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://inibuilds.com/pages/inimanager-v2',
	},
});
