export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cloud.memsource.com/web/systemInfo/json',
		path: 'translationEditor3PartVersion',
	},
	urls: [
		'https://download.memsource.com/production/updates/memsource-editor/win/archive/install/Phrase-{version}-windows.exe',
	],
});
