export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MBrassey',
		repo: 'agtop',
	},
	urls: ['https://github.com/MBrassey/agtop/releases/download/v{version}/agtop-windows-x86_64.zip'],
});
