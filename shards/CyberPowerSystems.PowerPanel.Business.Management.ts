export default defineShard({
	strategy: async () => {
		const page = await fetch(
			'https://www.cyberpower.com/global/en/product/sku/powerpanel_business_for_windows',
		).then((response) => response.text());
		const {
			captures: { listed },
		} = Anthelion.match(
			page,
			/"DocumentId":"SU-20040001-02","Name":"PowerPanel Business Management for Windows"[^{}]*?"Version":"v(?<listed>\d+(?:\.\d+)+)"/,
			'No PowerPanel Business Management version found',
		);
		// The page shortens x.y.0 to x.y, but the file name always has three parts.
		const version = /^\d+\.\d+$/.test(listed ?? '') ? `${listed}.0` : `${listed}`;

		return { version };
	},
	urls: ({ version }) => [
		{
			url: `https://dl4jz3rbrsfum.cloudfront.net/software/PPB_Mgt_Windows_v${version}.exe`,
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.cyberpower.com/global/en/File/GetFileSampleByType?fileId=SU-20040001-02&fileSubType=FileReleaseNote',
	},
});
