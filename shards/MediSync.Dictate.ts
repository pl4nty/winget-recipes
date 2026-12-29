export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.medisync.me/dictate/stable/latest.yml',
	},
});
