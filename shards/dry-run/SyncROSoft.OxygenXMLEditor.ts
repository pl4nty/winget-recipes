export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oxygenxml.com/xml_editor.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://archives.oxygenxml.com/Oxygen/Editor/InstData{version}/Windows64/VM/oxygen-64bit-openjdk.exe',
	],
});
