export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Borisovith',
		repo: 'SerialB',
	},
	urls: [
		'https://github.com/Borisovith/SerialB/releases/download/v{version}/SerialB.exe',
	],
});
