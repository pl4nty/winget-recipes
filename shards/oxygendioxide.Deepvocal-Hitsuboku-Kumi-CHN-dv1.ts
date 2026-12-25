export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxygen-dioxide',
		repo: 'hitsuboku-kumi-zh-deepvocal',
	},
	urls: [
		{
			url: 'https://github.com/oxygen-dioxide/hitsuboku-kumi-zh-deepvocal/releases/download/v{version}/Hitsuboku-Kumi-Chinese-deepvocal-{version}-dvtb1.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
