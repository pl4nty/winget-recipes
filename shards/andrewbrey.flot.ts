export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/andrewbrey/flot/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'andrewbrey',
		repo: 'flot',
		tag: 'v{version}',
	},
});
