export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/alexkim205/G-Desktop-Suite/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'alexkim205',
		repo: 'G-Desktop-Suite',
		tag: 'v{version}',
	},
});
