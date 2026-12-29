export default {
	'Mumble.Mumble.Client': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mumble-voip',
			repo: 'mumble',
		},
		urls: [
			'https://github.com/mumble-voip/mumble/releases/download/v{version}/mumble_client-{version}.x64.exe',
		],
	}),
	'Mumble.Mumble.Server': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mumble-voip',
			repo: 'mumble',
		},
		urls: [
			'https://github.com/mumble-voip/mumble/releases/download/{github.rawTag}/mumble_server-{version}.x64.exe',
		],
	}),
};
