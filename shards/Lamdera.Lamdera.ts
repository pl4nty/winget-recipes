export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/lamdera/compiler/tags',
		regex: /\/lamdera\/compiler\/releases\/tag\/(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://static.lamdera.com/bin/lamdera-{version}-windows-x86_64.zip'],
});
