export default {
	'Wingware.Wing.Personal': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://wingware.com/downloads/wing-personal',
			regex: /pub\/wing-personal\/(?<version>\d+(?:\.\d+)+)\/wing-personal-\k<version>\.exe/i,
		},
		urls: [
			{
				url: 'https://wingware.com/pub/wing-personal/{version}/wing-personal-{version}.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://wingware.com/pub/wing-personal/{captures.version}/CHANGELOG.txt',
		},
	}),
	'Wingware.Wing.Pro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://wingware.com/downloads/wingpro',
			regex:
				/^(?=[\s\S]*?pub\/wingpro\/(?<version>\d+(?:\.\d+)+)\/(?<name>wing(?:pro)?-\k<version>)\.exe)(?=[\s\S]*?pub\/wingpro\/(?<av>\d+(?:\.\d+)+)\/(?<an>wing(?:pro)?-\k<av>-arm64)\.exe)/i,
		},
		urls: [
			{
				url: 'https://wingware.com/pub/wingpro/{version}/{captures.name}.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://wingware.com/pub/wingpro/{captures.av}/{captures.an}.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://wingware.com/pub/wingpro/{captures.version}/CHANGELOG.txt',
		},
	}),
};
