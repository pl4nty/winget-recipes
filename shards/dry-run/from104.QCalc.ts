export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://github.com/from104/qcalc/releases/latest/download/latest.json',
	},
	releaseNotes: {
		source: 'github',
		owner: 'from104',
		repo: 'qcalc',
		tag: 'v{version}',
	},
});
