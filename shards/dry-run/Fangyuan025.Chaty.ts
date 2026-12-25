export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fangyuan025',
		repo: 'Chaty',
	},
	urls: [
		'https://github.com/Fangyuan025/Chaty/releases/download/v{version}/Chaty_{version}_x64-setup.exe',
	],
});
