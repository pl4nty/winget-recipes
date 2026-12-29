export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/24102250bw47iwh/td-latest.json',
		path: 'version',
	},
	urls: [
		'https://download.spellbook.legal/versions/{version}/windows/nsis/x64',
		'https://download.spellbook.legal/versions/{version}/windows/msi/x64',
	],
});
