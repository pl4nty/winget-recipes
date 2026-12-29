export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://calendar-desktop-release.notion-static.com/latest.yml',
	},
});
