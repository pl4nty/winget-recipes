export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.openvetta.com/desktop/stable/latest.yml',
	},
});
