export default {
	'Neokapi.Kapi': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'neokapi',
			repo: 'neokapi',
		},
		urls: [
			'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-{version}-windows-amd64-setup.exe',
			'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-{version}-windows-arm64-setup.exe',
		],
	}),
	'Neokapi.KapiCli': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'neokapi',
			repo: 'neokapi',
		},
		urls: [
			'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-cli_{version}_windows_amd64.zip',
			'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-cli_{version}_windows_arm64.zip',
		],
	}),
};
