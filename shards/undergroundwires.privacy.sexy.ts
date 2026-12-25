export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/undergroundwires/privacy.sexy/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'undergroundwires',
		repo: 'privacy.sexy',
		tag: '{version}',
	},
});
