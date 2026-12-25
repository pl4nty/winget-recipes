export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/antonycourtney/tad/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'antonycourtney',
		repo: 'tad',
		tag: 'v{version}',
	},
});
