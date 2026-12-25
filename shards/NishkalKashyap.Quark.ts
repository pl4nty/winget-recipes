export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/Nishkalkashyap/Quark-electron/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'Nishkalkashyap',
		repo: 'Quark-electron',
		tag: 'v{version}',
	},
});
