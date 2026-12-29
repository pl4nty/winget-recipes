export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.oncuetech.com/oncue/updates-stable.json',
		path: 'releases.0.version',
	},
	urls: [
		'https://download.oncuetech.com/oncue/setup/OnCue-{version}-win-x64-setup.exe',
		'https://download.oncuetech.com/oncue/setup/OnCue-{version}-win-x64-setup.msi',
	],
});
