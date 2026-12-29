export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop.langdock.com/global/stable/latest.yml',
		path: 'version',
	},
	urls: [
		'https://desktop.langdock.com/global/stable/Langdock-Setup-{version}-x64.exe',
		'https://desktop.langdock.com/global/stable/Langdock-Setup-{version}-arm64.exe',
	],
});
