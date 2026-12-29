function anyLogic(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.anylogic.com/files/AnyLogicUpdate.xml',
			regex: new RegExp(
				String.raw`<URL>https:\/\/www\.anylogic\.com\/files\/anylogic-${name}-(\d+(?:\.\d+)+)\.x86_64\.exe<\/URL>`,
				'i',
			),
		},
		urls: [`https://www.anylogic.com/files/anylogic-${name}-{version}.x86_64.exe`],
	});
}

export default {
	'AnyLogic.AnyLogic.Personal': anyLogic('ple'),
	'AnyLogic.AnyLogic.Professional': anyLogic('professional'),
	'AnyLogic.AnyLogic.University': anyLogic('university'),
};
