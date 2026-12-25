export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/dumbasPL/csgo-checker/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'dumbasPL',
		repo: 'csgo-checker',
		tag: 'v{version}',
	},
});
