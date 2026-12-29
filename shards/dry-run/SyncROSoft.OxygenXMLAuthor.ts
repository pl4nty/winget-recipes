export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oxygenxml.com/xml_author.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://archives.oxygenxml.com/Oxygen/Author/InstData{version}/Windows64/VM/oxygenAuthor-64bit-openjdk.exe',
	],
});
