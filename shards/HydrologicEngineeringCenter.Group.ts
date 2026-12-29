function hec(product: string, page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.hec.usace.army.mil/software/hec-${product}/${page}.aspx`,
			regex: new RegExp(
				String.raw`href="downloads\/(?<file>HEC-${file}_\d+_Setup\.exe)"><span class="fas fa-download"><\/span> Download<\/a> HEC-${file}\s+(?<version>\d+(?:\.\d+)+)`,
				'i',
			),
		},
		urls: [`https://www.hec.usace.army.mil/software/hec-${product}/downloads/{captures.file}`],
	});
}

export default {
	'HydrologicEngineeringCenter.HEC-RPT': hec('rpt', 'downloads', 'RPT'),
	'HydrologicEngineeringCenter.HEC-SSP': hec('ssp', 'download', 'SSP'),
};
