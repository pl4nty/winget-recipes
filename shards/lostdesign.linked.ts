export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/lostdesign/linked/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'lostdesign',
		repo: 'linked',
		tag: 'v{version}',
	},
});
