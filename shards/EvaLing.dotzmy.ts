export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evagelinaling',
		repo: 'dotz.my-update',
	},
	urls: [
		'https://github.com/evagelinaling/dotz.my-update/releases/download/{github.rawTag}/dotz.my_{version}_x64-setup.exe',
	],
});
