export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktuna.com/updates/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: ['https://desktuna.com/DeskTuna-win-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://desktuna.com/releases.html',
	},
});
