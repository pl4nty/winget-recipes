function vald(id: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://support.vald.com/api/v2/help_center/en-au/articles/${id}.json`,
			regex: /release-no\\?">v(\d+\.\d+\.\d+)</i,
		},
		version: '{version}.0',
		urls: [
			`https://vald-dashbord-content.s3.ap-southeast-2.amazonaws.com/scorebord/${file}.{version}.msi`,
		],
	});
}

export default {
	'VALD.ForceFrame': vald('29788227745305', 'ForceFrame'),
	'VALD.NordBord': vald('64946628907545', 'NordBord'),
};
