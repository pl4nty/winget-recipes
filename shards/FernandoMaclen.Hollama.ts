export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/fmaclen/hollama/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'fmaclen',
		repo: 'hollama',
		tag: '{version}',
	},
});
