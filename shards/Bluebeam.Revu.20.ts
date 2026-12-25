export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.bluebeam.com/revu/resources/release-notes-20-and-below.html',
		regex: />Revu<\/span> (20\.\d+\.\d+)<\/p>/i,
	},
	urls: [
		'https://downloads.bluebeam.com/software/downloads/{version}/MSIBluebeamRevu{version}x64.zip',
	],
});
