export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.akiflow.com/builds/latest.yml',
	},
});
