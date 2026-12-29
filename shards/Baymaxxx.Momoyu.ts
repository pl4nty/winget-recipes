export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Baymaxxx',
		repo: 'momoyu-pet',
	},
	urls: [
		'https://github.com/Baymaxxx/momoyu-pet/releases/download/v{version}/Momoyu_{version}_x64-setup.exe',
	],
});
