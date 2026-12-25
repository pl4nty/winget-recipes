export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mumble-voip',
		repo: 'mumble',
	},
	urls: [
		'https://github.com/mumble-voip/mumble/releases/download/v{version}/mumble_client-{version}.x64.exe',
	],
});
