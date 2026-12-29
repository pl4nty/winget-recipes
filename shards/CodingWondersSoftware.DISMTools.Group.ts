export default {
	'CodingWondersSoftware.DISMTools.Preview': defineShard({
		strategy: 'github-release',
		version: {
			source: 'product',
		},
		github: {
			owner: 'CodingWonders',
			repo: 'DISMTools',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/CodingWonders/DISMTools/releases/download/{github.rawTag}/dt_setup.exe',
		],
	}),
	'CodingWondersSoftware.DISMTools.Stable': defineShard({
		strategy: 'github-release',
		version: {
			source: 'product',
		},
		github: {
			owner: 'CodingWonders',
			repo: 'DISMTools',
		},
		urls: [
			{
				url: 'https://github.com/CodingWonders/DISMTools/releases/download/{github.rawTag}/dt_setup.exe',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
	}),
};
