export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.owlsort.com/windows/releases.win.json',
		path: 'Assets.0.Version',
	},
	urls: ['https://dl.owlsort.com/windows/Owlsort-{version}-win-Setup.exe'],
});
