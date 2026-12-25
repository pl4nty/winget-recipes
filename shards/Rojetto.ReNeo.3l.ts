export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rojetto',
		repo: 'ReNeo',
	},
	urls: ['https://github.com/Rojetto/ReNeo/releases/download/v{version}/ReNeo_3l.zip'],
});
