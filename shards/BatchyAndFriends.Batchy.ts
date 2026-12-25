export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.batchyandfriends.com/latest.json',
		path: 'version',
	},
	urls: [
		'https://releases.batchyandfriends.com/archive/Batchy-{version}-Setup.exe',
		'https://releases.batchyandfriends.com/archive/Batchy-{version}-Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://batchyandfriends.com/changelog',
	},
});
