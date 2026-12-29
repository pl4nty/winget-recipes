export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://timebuzzer.com/get/updates/latest.yml',
	},
});
