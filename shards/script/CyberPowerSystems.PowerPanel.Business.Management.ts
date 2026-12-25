import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

export default defineShard(async () => {
	const page = await fetch('https://www.cyberpower.com/global/en/product/sku/powerpanel_business_for_windows').then((response) =>
		response.text(),
	);
	const {
		captures: { listed },
	} = match(
		page,
		/"DocumentId":"SU-20040001-02","Name":"PowerPanel Business Management for Windows"[^{}]*?"Version":"v(?<listed>\d+(?:\.\d+)+)"/,
		'No PowerPanel Business Management version found',
	);
	// The page shortens x.y.0 to x.y, but the file name always has three parts.
	const version = /^\d+\.\d+$/.test(listed ?? '') ? `${listed}.0` : `${listed}`;

	return {
		version,
		urls: () => [
			{ url: `https://dl4jz3rbrsfum.cloudfront.net/software/PPB_Mgt_Windows_v${version}.exe`, architecture: 'x64' },
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.cyberpower.com/global/en/File/GetFileSampleByType?fileId=SU-20040001-02&fileSubType=FileReleaseNote',
		},
	};
});
