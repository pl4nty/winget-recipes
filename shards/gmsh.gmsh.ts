export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gmsh.info/',
		regex: /bin\/Windows\/gmsh-(\d+(?:\.\d+)+)-Windows64\.zip/i,
	},
	urls: ['https://gmsh.info/bin/Windows/gmsh-{version}-Windows64.zip'],
});
