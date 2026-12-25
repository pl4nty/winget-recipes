export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.godwit.io/godwit-sync/latest.json',
		path: 'version',
	},
	urls: [
		'https://downloads.godwit.io/godwit-sync/v{version}/godwit-sync_{version}_windows_amd64.zip',
	],
});
