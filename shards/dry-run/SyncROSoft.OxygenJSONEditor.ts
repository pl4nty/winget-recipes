export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oxygenxml.com/oxygen_json_editor.html',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://archives.oxygenxml.com/Oxygen/JSON/InstData{version}/Windows64/VM/oxygenJSON-64bit-openjdk.exe',
	],
});
