export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heyman',
		repo: 'heynote',
	},
	urls: ['https://github.com/heyman/heynote/releases/download/v{version}/Heynote_{version}.exe'],
});
