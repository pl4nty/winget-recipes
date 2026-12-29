export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://lcdn.icons8.com/setup/version.win.json',
		path: 'Version',
	},
	urls: [
		'https://lcdn.icons8.com/setup/LunacySetup.exe',
		'https://lcdn.icons8.com/setup/LunacySetup_arm64.exe',
	],
});
