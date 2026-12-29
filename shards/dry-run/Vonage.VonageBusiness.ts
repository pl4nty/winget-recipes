export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://vbc-downloads.vonage.com/win/latest.yml',
	},
});
