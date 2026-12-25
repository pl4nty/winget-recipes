export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/long-woo/12306-electron/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'long-woo',
		repo: '12306-electron',
		tag: 'v{version}',
	},
});
