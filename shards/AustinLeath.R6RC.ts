export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/AustinLeath/r6rc/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'AustinLeath',
		repo: 'r6rc',
		tag: 'v{version}',
	},
});
