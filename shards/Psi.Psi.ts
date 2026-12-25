export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/psi/rss?path=/Psi',
		regex: /\/files\/Psi\/[^/]+\/psi-(\d+(?:\.\d+)+)-win64-setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/psi/files/Psi/{version}/psi-{version}-win64-setup.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/psi-im/psi/blob/master/CHANGELOG',
	},
});
