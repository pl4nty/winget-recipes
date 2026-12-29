import { latestStable, page, stableUrl } from '../scripts/shards-lib/matchmycolor';

export default {
	'matchmycolor.Colibri': defineShard({
		strategy: async () => {
			const stable = await latestStable('Colibri_DotNet');

			return { version: `${stable}.0`, data: { stable } };
		},
		urls: ({ data: { stable } }) => [
			{ url: stableUrl('Colibri_DotNet', stable), overrides: { Architecture: 'x86' } },
		],
	}),
	'matchmycolor.Colibri.3': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: page,
			regex: /cdn\.matchmycolor\.com\/downloads\/ColibriInstaller_(3\.\d+\.\d+\.\d+)\.exe/i,
		},
		urls: [
			{
				url: 'https://cdn.matchmycolor.com/downloads/ColibriInstaller_{version}.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
	}),
};
