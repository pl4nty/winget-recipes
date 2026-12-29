export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gc-updates.elgato.com/windows/echw-update/final/app-version-check.json.php',
		path: 'Automatic.Version',
	},
	urls: ['Automatic.fileURL'],
});
