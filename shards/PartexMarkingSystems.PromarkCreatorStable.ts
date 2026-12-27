export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://promark.partex.pl/download/stable-v3/',
		regex:
			/(?<version>\d+(?:\.\d+)+)\thttps:\/\/promark\.partex\.pl\/download\/stable-v3\/(?<dir>[\d.]+)\/en-US\/Promark_Creator_Setup\.msi/i,
	},
	urls: [
		'https://promark.partex.pl/download/stable-v3/{captures.dir}/en-US/Promark_Creator_Setup.msi',
	],
});
