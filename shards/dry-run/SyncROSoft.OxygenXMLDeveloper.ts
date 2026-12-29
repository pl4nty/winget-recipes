export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oxygenxml.com/xml_developer.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://archives.oxygenxml.com/Oxygen/Developer/InstData{version}/Windows64/VM/oxygenDeveloper-64bit-openjdk.exe',
	],
});
