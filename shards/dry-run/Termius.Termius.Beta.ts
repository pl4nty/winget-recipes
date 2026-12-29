export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://autoupdate.termius.com/windows-beta/latest.yml',
	},
});
