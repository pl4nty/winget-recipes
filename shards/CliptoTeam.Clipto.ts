export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/clipto-pro/Desktop/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'clipto-pro',
		repo: 'Desktop',
		tag: 'v{version}',
	},
});
