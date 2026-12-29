export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'f1resh',
		repo: 'sshtermaq',
	},
	urls: [
		'https://github.com/f1resh/sshtermaq/releases/download/{version}/SSHTermaq-{version}-setup.exe',
	],
});
