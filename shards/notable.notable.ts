export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/notable/notable/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'notable',
		repo: 'notable',
		tag: 'v{version}',
	},
});
