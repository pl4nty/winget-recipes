export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://update-desktop.redact.dev/build/latest.yml',
	},
});
