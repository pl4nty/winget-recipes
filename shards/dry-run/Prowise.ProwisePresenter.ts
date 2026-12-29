export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://login.prowise.com/.well-known/prowise/presenter-electron/latest.yml',
	},
	urls: [
		'https://presenter0prowise.blob.core.windows.net/production/presenter-electron/Prowise%20Presenter%20Setup%20{version}.exe',
		'https://presenter0prowise.blob.core.windows.net/production/presenter-electron/Prowise%20Presenter%20{version}.msi',
	],
});
