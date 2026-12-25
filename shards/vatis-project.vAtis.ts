export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://vatis.app/updates/windows/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: ['https://hub.vatis.app/download/windows'],
});
