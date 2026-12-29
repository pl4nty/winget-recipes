export default {
	'Reshade.Setup': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://reshade.me/',
			regex: /href="\/downloads\/ReShade_Setup_([\d.]+)\.exe"/i,
		},
		urls: ['https://reshade.me/downloads/ReShade_Setup_{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://reshade.me/releases',
		},
	}),
	'Reshade.Setup.AddonsSupport': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://reshade.me/',
			regex: /href="\/downloads\/ReShade_Setup_([\d.]+)_Addon\.exe"/i,
		},
		urls: ['https://reshade.me/downloads/ReShade_Setup_{version}_Addon.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://reshade.me/releases',
		},
	}),
};
