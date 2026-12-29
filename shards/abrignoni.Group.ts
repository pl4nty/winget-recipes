export default {
	'abrignoni.ALEAPP': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'abrignoni',
			repo: 'ALEAPP',
		},
		urls: [
			'https://github.com/abrignoni/ALEAPP/releases/download/v{version}/ALEAPP-{version}-windows-x64-portable.zip',
			'https://github.com/abrignoni/ALEAPP/releases/download/v{version}/ALEAPP-{version}-windows-arm64-portable.zip',
		],
	}),
	'abrignoni.ALEAPP-cli': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'abrignoni',
			repo: 'ALEAPP',
		},
		urls: [
			'https://github.com/abrignoni/ALEAPP/releases/download/{github.rawTag}/ALEAPP-{version}-windows-x64-portable.zip',
			'https://github.com/abrignoni/ALEAPP/releases/download/{github.rawTag}/ALEAPP-{version}-windows-arm64-portable.zip',
		],
	}),
};
