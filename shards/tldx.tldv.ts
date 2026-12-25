export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.tldv.io/latest.yml',
	},
});
