export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://storage.googleapis.com/nextivawebsites-misc/nextivaone/production/latest.yml',
		path: 'version',
	},
	urls: [
		'https://assets.nextiva.com/download/Nextiva-win.exe',
		'https://assets.nextiva.com/download/Nextiva-win.msi',
	],
});
