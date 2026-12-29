export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=GIG&latest=true&type=eap',
		path: 'GIG.0.build',
	},
	urls: [
		'https://download.jetbrains.com/gitclient/GitClient-{version}.exe',
		'https://download.jetbrains.com/gitclient/GitClient-{version}-aarch64.exe',
	],
});
