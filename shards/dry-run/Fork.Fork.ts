export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://fork.dev/update/win/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: ['https://cdn.fork.dev/win/Fork-{version}.exe'],
});
