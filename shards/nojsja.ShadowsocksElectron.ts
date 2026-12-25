export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/nojsja/shadowsocks-electron/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'nojsja',
		repo: 'shadowsocks-electron',
		tag: 'v{version}',
	},
});
