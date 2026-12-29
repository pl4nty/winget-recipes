export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop.read.ai/updates/latest.json',
		path: 'version',
	},
	urls: [
		'https://desktop.read.ai/updates/windows/x86_64/{version}/Read%20AI_{version}_x64-setup.exe',
	],
});
