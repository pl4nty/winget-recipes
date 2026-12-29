export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.chatwise.app/latest.yml',
	},
});
