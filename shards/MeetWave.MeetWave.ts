export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://dl.meetwave.io/release/latest.yml',
	},
});
