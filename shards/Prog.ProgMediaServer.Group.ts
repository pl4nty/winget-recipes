function progMediaServer(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.progdvb.com/media_cs.html',
			regex: new RegExp(
				String.raw`files\.progdvb\.com\/server\/pms_${name}\.(\d+\.\d+)\.x64\.exe`,
				'i',
			),
		},
		urls: [
			`https://files.progdvb.com/server/pms_${name}.{version}.exe`,
			`https://files.progdvb.com/server/pms_${name}.{version}.x64.exe`,
		],
	});
}

export default {
	'Prog.ProgMediaServer.Large': progMediaServer('large'),
	'Prog.ProgMediaServer.Small': progMediaServer('small'),
};
