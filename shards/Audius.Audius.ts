export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.audius.co/latest.yml',
	},
});
