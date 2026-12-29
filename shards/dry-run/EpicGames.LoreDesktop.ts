export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.lore.org/desktop/updates/stable/latest.yml',
	},
});
