export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shrey-raj-singh',
		repo: 'tuidit',
	},
	urls: ['https://github.com/Shrey-raj-singh/tuidit/releases/download/v{version}/tuidit.exe'],
});
