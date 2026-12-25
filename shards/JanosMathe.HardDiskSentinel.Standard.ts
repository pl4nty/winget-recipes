export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hdsentinel.com/download.php',
		regex: /Hard Disk Sentinel<\/a> \(standard\) <b>v(\d+\.\d+)<\/b>/i,
	},
	urls: ['https://www.harddisksentinel.com/hdsentinel_setup.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hdsentinel.com/revision.php',
	},
	replace: true,
});
