export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.linear.app/latest.yml',
	},
});
