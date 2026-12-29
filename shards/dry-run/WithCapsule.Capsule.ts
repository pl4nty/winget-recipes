export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.withcapsule.app/latest.json',
		path: 'version',
	},
	urls: [
		'https://downloads.withcapsule.app/v{version}/Capsule_{version}_x64-setup.exe',
		'https://downloads.withcapsule.app/v{version}/Capsule_{version}_x64_en-US.msi',
	],
});
