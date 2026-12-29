function amsSoftware(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://ams-photo-software.com/install/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://ams-photo-software.com/install/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'AMSSoftware.BusinessCardMaker': amsSoftware('CardMakerAMS'),
	'AMSSoftware.InteriorDesign3D': amsSoftware('InteriorDesign3DAMS'),
	'AMSSoftware.PassportPhotoMaker': amsSoftware('PassportMakerAMS'),
	'AMSSoftware.PhoenixFileRescue': amsSoftware('PhoenixFileRescueAMS'),
	'AMSSoftware.PhotoWorks': amsSoftware('PhotoWorksAMS'),
};
