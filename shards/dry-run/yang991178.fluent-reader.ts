export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yang991178',
		repo: 'fluent-reader',
	},
	urls: [
		'https://github.com/yang991178/fluent-reader/releases/download/v{version}/Fluent.Reader.Setup.{version}.x64.exe',
	],
});
