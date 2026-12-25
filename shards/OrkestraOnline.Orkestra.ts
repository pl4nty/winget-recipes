export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OrkestraOnline',
		repo: 'Orkestra_Online',
	},
	urls: [
		'https://github.com/OrkestraOnline/Orkestra_Online/releases/download/{version}/Orkestra.v.{version}.msi',
	],
});
