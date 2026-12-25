export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MscrmTools',
		repo: 'XrmToolBox',
	},
	urls: ['https://github.com/MscrmTools/XrmToolBox/releases/download/v{version}/XrmToolbox.zip'],
});
