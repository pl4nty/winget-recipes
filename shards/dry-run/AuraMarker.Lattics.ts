export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.zine.la/lattics/win/latest.yml',
	},
});
