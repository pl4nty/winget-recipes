export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.superhuman.com/native-update/latest.yml',
	},
});
