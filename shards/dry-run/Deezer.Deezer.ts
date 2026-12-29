export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://www.deezer.com/desktop/update/latest.yml?architecture=x86&platform=win32&platformVersion=10.0.22000',
	},
});
