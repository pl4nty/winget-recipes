export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Reqwey',
		repo: 'ollamate',
	},
	urls: [
		'https://github.com/Reqwey/ollamate/releases/download/{version}/ollamate_{version}_x64-setup.exe',
		'https://github.com/Reqwey/ollamate/releases/download/{version}/ollamate_{version}_x64_en-US.msi',
	],
});
