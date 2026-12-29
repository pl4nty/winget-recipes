export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://speech-desktop-app-update.speech.com/sl-desktop-app-updates/latest/speechlive-desktop-windows-win64.msi',
	],
});
