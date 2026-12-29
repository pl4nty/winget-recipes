export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.rakelabs.ai/latest.yml',
	},
	urls: ['https://releases.rakelabs.ai/Rake-Setup-{version}.exe'],
});
