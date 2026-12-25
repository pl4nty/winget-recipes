export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/ahkohd/switch-desktop/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'ahkohd',
		repo: 'switch-desktop',
		tag: 'v{version}',
	},
});
