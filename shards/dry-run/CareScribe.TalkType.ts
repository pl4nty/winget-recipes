export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://storage.googleapis.com/talktype-desktop-releases/latest.yml',
	},
	urls: [
		'https://storage.googleapis.com/talktype-desktop-releases/{version}/windows/TalkType-Installer.exe',
	],
});
