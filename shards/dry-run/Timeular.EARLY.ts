export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.early.app/win/production/latest.yml',
	},
});
