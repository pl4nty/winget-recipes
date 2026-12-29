export default {
	'Audinate.DanteVia': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.getdante.com/support/software-downloads/',
			regex:
				/DanteVia\/(?<major>\d+)\/(?<minor>\d+\.\d+)\/DanteVia-(?<version>\d+(?:\.\d+)+)_windows\.exe/i,
		},
		urls: [
			{
				url: 'https://audinate-software-updates.sgp1.cdn.digitaloceanspaces.com/DanteVia/{captures.major}/{captures.minor}/DanteVia-{version}_windows.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.getdante.com/releases/dante-via/windows/dante-via-v{version|.|-}-windows/',
		},
	}),
	'Audinate.DanteVirtualSoundcard': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.getdante.com/support/software-downloads/',
			regex:
				/DanteVirtualSoundcard\/(?<major>\d+)\/(?<minor>\d+\.\d+)\/DVS-(?<version>\d+(?:\.\d+)+)_windows\.exe/i,
		},
		urls: [
			{
				url: 'https://audinate-software-updates.sgp1.cdn.digitaloceanspaces.com/DanteVirtualSoundcard/{captures.major}/{captures.minor}/DVS-{version}_windows.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.getdante.com/releases/dante-virtual-soundcard/windows/dante-virtual-soundcard-v{version|.|-}-windows/',
		},
	}),
};
