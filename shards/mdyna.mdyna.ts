export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/mdyna/mdyna-app/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'mdyna',
		repo: 'mdyna-app',
		tag: 'v{version}',
	},
});
