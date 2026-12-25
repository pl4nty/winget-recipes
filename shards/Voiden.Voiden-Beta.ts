export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://voiden.md/api/download/beta/win32/x64/latest.yml',
	},
});
