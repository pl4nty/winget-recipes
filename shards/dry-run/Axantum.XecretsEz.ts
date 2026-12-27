export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.axantum.com/api/download?pid=ez-win-x64',
		path: 'version',
	},
	version: '{version}.0',
	urls: [
		'https://www.axantum.com/{data.path}',
		'https://www.axantum.com/build/win/XecretsEz-Win-arm64-{version}.msix',
	],
});
