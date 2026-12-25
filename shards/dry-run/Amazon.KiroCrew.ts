export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.crew.kiro.dev/feed/stable/latest.yml',
	},
});
